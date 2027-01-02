---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebd1c3009bf2d236310cb01dffcb269b4d93a675374dff162cf13f7ba472ff11
title: Triggers and Recovered Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/invokingapex/apex-triggers-recovered-records.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-recovered-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 515c60e53421105ec102ea03cc87da4b677e8826ce65334a1f1a05d4292966ee
products:
  - Salesforce Platform
---

# Triggers and Recovered Records

The `after undelete` trigger event only works with recovered records—that is, records that were deleted and then recovered from the Recycle Bin through the `undelete` DML statement. These are also called undeleted records.

The `after undelete` trigger events only run on top-level objects. For example, if you delete an Account, an Opportunity may also be deleted. When you recover the Account from the Recycle Bin, the Opportunity is also recovered. If there is an `after undelete` trigger event associated with both the Account and the Opportunity, only the Account `after undelete` trigger event executes.

The `after undelete` trigger event only fires for custom objects and these standard objects.

- Account
- Asset
- Campaign
- Case
- Contact
- ContentDocument
- Contract
- Event
- Lead
- Opportunity
- Product
- Solution
- Task
