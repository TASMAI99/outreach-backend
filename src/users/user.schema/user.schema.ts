import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class User {
  @Prop() name: string;
  @Prop({ unique: true }) email: string;
  @Prop() password: string;
  @Prop({ default: false }) isAdmin: boolean;
  @Prop({ type: [{ workspaceId: String, role: String }], default: [] })
  workspaces: { workspaceId: string; role: string }[];
}

export const UserSchema = SchemaFactory.createForClass(User);