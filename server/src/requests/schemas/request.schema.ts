import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type RequestDocument = RequestEntry & Document;

@Schema({ timestamps: true })
export class RequestEntry {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  message: string;

  @Prop({ default: null })
  category: string | null;

  @Prop({ default: null })
  summary: string | null;

  @Prop({ default: null })
  urgency: string | null;
}

export const RequestSchema = SchemaFactory.createForClass(RequestEntry);
