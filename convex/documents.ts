import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const get = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("documents").collect();
  },
});

export const seed = mutation({
  args: {
    data: v.array(
      v.object({
        header: v.string(),
        type: v.string(),
        status: v.string(),
        target: v.string(),
        limit: v.string(),
        reviewer: v.string(),
      })
    ),
  },
  handler: async (ctx, args) => {
    for (const doc of args.data) {
      await ctx.db.insert("documents", doc);
    }
  },
});
