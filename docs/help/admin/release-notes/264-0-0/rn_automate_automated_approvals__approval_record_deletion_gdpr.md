---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f95ee48620580bbc1e4c69924bfc69ad083a7f20caa485374c3759129ae64cc
title: Delete Approval Submission Records to Meet GDPR Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_automated_approvals__approval_record_deletion_gdpr.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_automated_approvals__approval_record_deletion_gdpr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 895022dfc8f3429b15ababc99f7a17404505d008c1cd729985fb42d47db7b47a
description: Fulfill GDPR and other compliance requests to delete customer data relating to approvals. When you delete a parent record, Salesforce cancels related in-progress approval submissions at 3:00 AM in the time zone of your org's instance. You can then manually delete the related approval submission records. Deleting approval submission records also deletes their child records.
products:
  - Cross Cloud
release: "264"
---
# Delete Approval Submission Records to Meet GDPR Requirements

Fulfill GDPR and other compliance requests to delete customer data relating to approvals. When you delete a parent record, Salesforce cancels related in-progress approval submissions at 3:00 AM in the time zone of your org's instance. You can then manually delete the related approval submission records. Deleting approval submission records also deletes their child records.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, Einstein 1 Editions, Agentforce 1 Editions, and Developer editions.

**Who:** To delete approval submission records, you need the Approval Admin or Modify All Data permission.

**How:** When you delete a parent record, the 3:00 AM cancellation job runs automatically. Once a related approval submission is in a terminal state, open the record and click Delete.

#### See Also

- [_Salesforce Help_: Delete Approval Submission Records](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_delete_approval_submission_record.htm&type=5&language=en_US)