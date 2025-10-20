'use server'

import prisma from "@/lib/prisma";
import { CreateCollectionSchemaType } from "@/schema/createCollection";
import { currentUser } from "@clerk/nextjs/server";

export async function createCollection(form: CreateCollectionSchemaType) {
    const user = await currentUser();
    if (!user) {
        throw new Error("User not found");
    }

    return await prisma.collection.create({
        data: {
            userId: user.id,
            color: form.color,
            name: form.name,
        }
    })
}