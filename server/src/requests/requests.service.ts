import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RequestEntry, RequestDocument } from './schemas/request.schema';
import { CreateRequestDto } from './dto/create-request.dto';
import { AiService } from '../ai/ai.service';

@Injectable()
export class RequestsService {
  private readonly logger = new Logger(RequestsService.name);

  constructor(
    @InjectModel(RequestEntry.name) private requestModel: Model<RequestDocument>,
    private aiService: AiService,
  ) {}

  async create(dto: CreateRequestDto) {
    const doc = await this.requestModel.create(dto);

    // fire-and-forget — respond 201 immediately, AI runs in background
    setImmediate(() => this.runEnrichment(doc._id.toString(), dto.name, dto.email, dto.message));

    return doc;
  }

  async findAll(page = 1, category?: string) {
    const limit = 10;
    const skip = (page - 1) * limit;

    const filter: any = {};
    if (category) filter.category = category;

    const [items, total] = await Promise.all([
      this.requestModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      this.requestModel.countDocuments(filter),
    ]);

    return {
      data: items,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  private async runEnrichment(id: string, name: string, email: string, message: string) {
    try {
      const result = await this.aiService.enrichRequest(name, email, message);
      await this.requestModel.findByIdAndUpdate(id, result);
    } catch (err) {
      this.logger.error(`Enrichment update failed for ${id}`, (err as any)?.message);
    }
  }
}