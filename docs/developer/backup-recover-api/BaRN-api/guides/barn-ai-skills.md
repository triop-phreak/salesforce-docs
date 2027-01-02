---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3264692b9c7b1d063dfbbca7a815244eb29a7ff486c9b7776316a8303fc6be0b
title: Salesforce AI Skills for Backup & Recover Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/backup-recover-api/BaRN-api/guides/barn-ai-skills.md
canonical_url: https://developer.salesforce.com/docs/platform/barn-api/guide/barn-ai-skills.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f523dc5d1bf17dbbf429452aef4fef329924741e5d21a25218a8c90f1794e91a
products:
  - Salesforce Platform
---
# Salesforce AI Skills for Backup & Recover Next

Backup & Recover Next skills are accessed through the Headless 360 MCP Server — they are not a separately hosted MCP server. These recipes expose Backup & Recover Next policy management capabilities to AI agents: run a backup or compare backups on demand, cancel a running backup, get backup and object results, manage backup settings and view activities and audit events.

## Prerequisites

- **API version**: v68.0 and later
- **Backup & Recover Data** and **Backup & Recover Files** licenses enabled in your org
- Permissions:
  - Relevant permissions for each action enabled. Learn more in [Assign the Salesforce Backup & Recover Next Permissions](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_permissions.htm&type=5)
  - Object-level and field-level security applies to all operations

For setup instructions, see [Set Up Your Org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html).

## Server URL

Backup & Recover Next skills are accessed through the Headless 360 MCP Server.

- **Production:** `https://api.salesforce.com/platform/mcp/v1/platform/headless-360`
- **Sandbox/Scratch:** `https://api.salesforce.com/platform/mcp/v1/sandbox/platform/headless-360`

Use the Headless 360 server’s **Discover** tool to find Backup & Recover Next operations at runtime.

## Activate the Headless 360 Server

1. From Setup, in the Quick Find box, enter `MCP Servers`, and then select **MCP Servers**.
2. Find **headless-360** in the list of servers.
3. Click **Activate**.

Once activated, use the server’s **Discover** tool to find Backup & Recover Next operations.

## Available Skills

### view-current-region

Identify what region an org's Backup & Recover data is stored in, including its location name, continent, and AWS region.

Sample prompts:

- “Where is our Backup & Recover data stored?"
- "Which AWS region holds our Salesforce backup data?"
- "Is our backup data stored in Europe?"
- "Have we picked a backup storage region yet?"

### view-backup-policy

See the org's backup schedule and frequency, excluded objects, whether backups include files and attachments, and whether scheduled backups are running or paused.

Sample prompts:

- "Are scheduled backups running in my org, or have they been paused?"
- "What time do our daily incremental backups run?"
- "Give me a backup configuration summary for our compliance review."
- "Is the Case object excluded from backups?"
- "Who excluded objects from our backups, and why?"
- "Are files and attachments included in our backups?"

### view-backup-retention

See how long Backup & Recover stores the org’s backups, including how long each retention tier (default, daily, weekly, and monthly) is stored, who last updated the retention period, and when.

Sample prompts:

- "What's the backup retention policy for this org?"
- "How many years are our monthly backups retained?"
- "Do we keep backups for at least 7 years?"
- "List each backup retention rule with its creator and creation date."

### monitor-backups

List the org's recent backups with their state, type, start and end times, and record counts. Then view per-object detail for one backup.

Sample prompts:

- "Did last night's backup succeed?"
- "Is a backup running right now?"
- "Have any backups failed this week?"
- "How many Account records were backed up in the most recent backup?"
- "Who started the last on-demand backup, and when?"
- "How long did the last full backup take to finish?"

### run-on-demand-backup

Start a backup of the org's data by using the existing backup policy. Track the backup for up to five minutes, and report how many records it captured. Provide the backup ID to check on it after. The backup is incremental if a full backup has already completed. Otherwise, it's a full backup. This skill counts toward the daily limit for on-demand backups.

Sample prompts:

- "Run a backup now."
- "Back up before tonight's deployment."
- "Start a backup and tell me how many records it captured."

### cancel-backup

Cancel a queued or running backup if, for example, the backup is stalled or production changes are planned. The canceled backup can’t be used for any Backup & Recover activities, such as search or restore. You must provide a reason for canceling the backup.

Sample prompts:

- "Is there a backup running? If so, I want to cancel it."
- "I started a backup by mistake. Cancel it."
- "There's a backup that's been stuck for hours. Cancel it."

### review-backup-audit-events

Review the Backup & Recover audit events to see who performed each action, when they performed it, and whether it succeeded. The most recent events appear first.

Sample prompts:

- "Who canceled last night's backup?"
- "Who started an on-demand backup today?"
- "Show me recent Backup & Recover activity."
- "Have any backup actions failed this week?"
- "Give me a summary of all backup activity in the last 30 days for our audit."

### monitor-recover-activities

List the org's compare and restore activities to see which are running, which have finished, and whether they succeeded, failed, or finished with errors. Then view the status, timing, and parameters of one activity.

Sample prompts:

- "Has my restore finished previewing?"
- "Have any restore or compare activities failed this week?"
- "Did yesterday's restore manage to restore all the records, or were there errors?"
- "Who started the most recent restore?"
- "How long did the last compare take?"
- "Which two backups did the last compare use?"

### compare-backups

Compare two backups and generate a change report showing, for each object, how many records were added, changed, and deleted. If a data load causes problems or records are deleted by mistake, use this skill to identify which objects were affected and how many records changed. You can compare all objects between the two backups, or select specific objects to compare. Objects that don't exist in both backups are skipped. This skill doesn't restore any data.

Sample prompts:

- "A data load ran this morning and something looks wrong. What changed between last night's backup and today's?"
- "Someone may have mass-deleted Contacts yesterday. Compare the backups from before and after."
- "Compare Accounts and Opportunities between the last two backups."
- "How many Case records were added or deleted since last week's backup?"
  "Show me everything that changed in the org between Monday's and Friday's backups."
- "We changed our integration on Tuesday. Which objects changed the most since then?"
