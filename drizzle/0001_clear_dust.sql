CREATE TABLE `achievements` (
	`id` int AUTO_INCREMENT NOT NULL,
	`internshipId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`date` date,
	`impact` text,
	`recruiterHighlight` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `achievements_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `dailyLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`internshipId` int NOT NULL,
	`date` date NOT NULL,
	`attended` boolean NOT NULL DEFAULT true,
	`reason` text,
	`notes` text,
	`obstacles` boolean NOT NULL DEFAULT false,
	`obstacleDetails` text,
	`mood` enum('happy','neutral','sad','frustrated','energized'),
	`moodNote` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `dailyLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `guestbookEntries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`dailyLogId` int NOT NULL,
	`visitorName` varchar(255),
	`comment` text NOT NULL,
	`approved` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `guestbookEntries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `internships` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`company` varchar(255) NOT NULL,
	`location` varchar(255) NOT NULL,
	`latitude` decimal(10,8) NOT NULL,
	`longitude` decimal(11,8) NOT NULL,
	`startDate` date NOT NULL,
	`endDate` date NOT NULL,
	`description` text,
	`philosophy` text,
	`themeColor` varchar(7) DEFAULT '#1A1A1A',
	`themeAccent` varchar(7) DEFAULT '#D4A574',
	`backgroundGradient` text,
	`logoUrl` varchar(512),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `internships_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `kudos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`dailyLogId` int NOT NULL,
	`visitorId` varchar(128) NOT NULL,
	`count` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `kudos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tasks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`dailyLogId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`completed` boolean NOT NULL DEFAULT false,
	`priority` enum('low','medium','high') DEFAULT 'medium',
	`dueDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `tasks_id` PRIMARY KEY(`id`)
);
