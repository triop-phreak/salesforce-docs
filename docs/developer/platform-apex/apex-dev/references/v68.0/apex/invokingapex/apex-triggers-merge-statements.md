---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d56c3e3cbd7a2c6a1262163c674967a0da9434d646f81ce50f44c7b7a17ecc2
title: Triggers and Merge Statements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/invokingapex/apex-triggers-merge-statements.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-merge-statements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57af0c94171616a38089ce979871ecf092a994fcb1829d80a07cacfd6706d784
products:
  - Salesforce Platform
---

# Triggers and Merge Statements

Merge events do not fire their own trigger events. Instead, they fire delete and update events as follows:

- **Deletion of losing records**: A single merge operation fires a single delete event for all records that are deleted in the merge. To determine which records were deleted as a result of a merge operation use the `MasterRecordId` field in `Trigger.old`. When a record is deleted after losing a merge operation, its `MasterRecordId` field is set to the ID of the winning record. The `MasterRecordId` field is only set in `after delete` trigger events. If your application requires special handling for deleted records that occur as a result of a merge, you need to use the `after delete` trigger event.
- **Update of the winning record**: A single merge operation fires a single update event for the winning record only. Any child records that are reparented as a result of the merge operation do not fire triggers.

For example, if two contacts are merged, only the delete and update contact triggers fire. No triggers for records related to the contacts, such as accounts or opportunities, fire.

The following is the order of events when a merge occurs:

1.  The `before delete` trigger fires.
2.  The system deletes the necessary records due to the merge, assigns new parent records to the child records, and sets the `MasterRecordId` field on the deleted records.
3.  The `after delete` trigger fires.
4.  The system does the specific updates required for the master record. Normal update triggers apply.
