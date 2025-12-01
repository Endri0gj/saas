import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    externalId: v.string(),
  }).index("byExternalId", ["externalId"]),
  documents: defineTable({
    header: v.string(),
    type: v.string(),
    status: v.string(),
    target: v.string(),
    limit: v.string(),
    reviewer: v.string(),
  }),
});
