ALTER TABLE `sales` RENAME TO `orderItems`;--> statement-breakpoint
CREATE TABLE `orders` (
	`id` text(255) PRIMARY KEY NOT NULL,
	`userId` text(255) NOT NULL,
	`stripePaymentIntentId` text(255),
	`status` text(20) DEFAULT 'pending' NOT NULL,
	`totalAmount` integer NOT NULL,
	`createdAt` integer DEFAULT (unixepoch()) NOT NULL,
	`updatedAt` integer,
	FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_orderItems` (
	`id` text(255) PRIMARY KEY NOT NULL,
	`orderId` text(255) NOT NULL,
	`bookId` text(255) NOT NULL,
	`quantity` integer DEFAULT 1 NOT NULL,
	`unitPrice` integer NOT NULL,
	`createdAt` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`orderId`) REFERENCES `orders`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`bookId`) REFERENCES `books`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_orderItems`("id", "orderId", "bookId", "quantity", "unitPrice", "createdAt") SELECT "id", "orderId", "bookId", "quantity", "unitPrice", "createdAt" FROM `orderItems`;--> statement-breakpoint
DROP TABLE `orderItems`;--> statement-breakpoint
ALTER TABLE `__new_orderItems` RENAME TO `orderItems`;--> statement-breakpoint
PRAGMA foreign_keys=ON;