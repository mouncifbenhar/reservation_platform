import { Prop , Schema , SchemaFactory } from '@nestjs/mongoose'
import { UserRole } from '../enums/user-role.enum.js';
@Schema({ timestamps: true })
export class User {

    @Prop({ required: true })
    name: string;

    @Prop({ required: true , unique: true})
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop({required: true,default: UserRole.USER ,enum:UserRole})
    role: UserRole


}

export const UserSchema = SchemaFactory.createForClass(User)