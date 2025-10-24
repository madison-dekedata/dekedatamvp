ALTER TABLE "leagues" ADD COLUMN "league_status" varchar(20) DEFAULT 'inactive' NOT NULL;--> statement-breakpoint
ALTER TABLE "leagues" ADD COLUMN "hub_status" varchar(20) DEFAULT 'inactive' NOT NULL;--> statement-breakpoint
ALTER TABLE "leagues" DROP COLUMN "pending";