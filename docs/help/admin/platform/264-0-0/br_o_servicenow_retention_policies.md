---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a807c7a5285c24879fa694fa0558d1c54a8f6262cdd864176ed058cf08e78d3
title: ServiceNow Backup Retention Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_retention_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_retention_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d939578387589801f3968a6e93ae05b05eb8fbe9cb8554c1a58e6d41999b25ce
description: Retention policies help you meet requirements for keeping data backed up. You can adjust retention periods and retain backups indefinitely when needed for legal procedures.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# ServiceNow Backup Retention Policies

Retention policies help you meet requirements for keeping data backed up. You can adjust retention periods and retain backups indefinitely when needed for legal procedures.

In the Options menu, you can manage your retention policies. A data retention policy is an established protocol for retaining information for operational or regulatory compliance needs.

Retention policies can be set to meet any internal requirements set by your organization for keeping data backed up.

Your backups are stored on encrypted volumes for a default number of years. Admins can edit backup retention periods as well as their frequency. The Retention feature specifies how long we retain a copy of the backup for your use. For example, for a retention policy set to six months, once a backup is six months old, we automatically purge it to ensure you remain compliant with internal data policies.

On the day after retention ends, the Own application marks the backup as deleted, and the backup appears grayed out in the Backup History list. You will no longer be able to access this backup dataset.

## Attachments

Once a month, the Own application checks which attachment files are related to backups. Files that are not associated with any backup will be purged.

## Retention Policy Tags on Backup History

The weekly retention policy behavior determines the best candidate for the "weekly" retention daily. Leveraging a logic that plans for the worst, the weekly retention tag will appear to migrate daily until it achieves the closest match for that week and will "set" on it.

For example, the weekly retention is set to Saturday, and today is November 2nd, 2021, a Tuesday.

In the best-case scenario, the weekly retention tag will show correctly on October 30th, 2021 - a Saturday, but will migrate on November 2nd until settling on November 7th, 2021. Suppose, for some reason, Friday was the last backup day. In that case, the Own application ensures a weekly data set will always be available next to the scenario set by the customer's retention policy, which means Friday for that week.

The retention policy will only allow automatic backups per configured plan. Meaning, if you are on the default one auto-backup a day plan and have an automatic backup scheduled for 10 AM, which runs for 2 hours, and then reconfigure the scheduler to run automatically again at 10 PM, the retention policy will delete the older backup to conform to the plan.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Manual backups do not affect this count. The automatic scheduler is always running synced to UTC.

## Edit ServiceNow Retention Policies

Adjust policies to retain backups for a specific duration, after which the backups are automatically purged.

You can configure daily, weekly, monthly, and yearly frequencies, specifying how often the Own application checks and acts on the retention period policy. The frequency can be driven via a matrix to achieve specific business use case policy configurations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Applying a new retention policy with a period less than the original retention period may result in the automatic purging of older backups.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Legal Hold is a retention policy feature for companies that find themselves in legal procedures requiring them to store data for undisclosed periods. Legal Hold is intended for specific backups that should never be deleted, enabling storing and not losing original evidence (such as transcripts, financial documents, and pictures) for use in legal matters. If you need to activate the Legal Hold attribute, please contact our Customer Support Team.

1. Click Edit Retention Policy.
2. Select whether to Always keep last 15 backups.
3. Select the Retention period from the drop-down list.
4. Click Apply Policy.
5. Click Update. The updates will be applied within 10 days.