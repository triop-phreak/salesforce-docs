---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d40254aa539498a159c77e0635d10ab00210be6c595cf85ad429c486ad8033bf
title: New Objects and Fields in Nonprofit Cloud for Fundraising
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/rn_npc_fr_new_objects_and_fields_in_fundraising.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.rn_npc_fr_new_objects_and_fields_in_fundraising.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90b73567f96e8721d1af53b13a284cc5f3a67e9dbaf38c0ea946ff887b18877e
description: Do more with the new Nonprofit Cloud for Fundraising objects.
products:
  - Education
release: "264"
---
# New Objects and Fields in Nonprofit Cloud for Fundraising

Do more with the new Nonprofit Cloud for Fundraising objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-sfdo_release_notes_238_246-264-0-0-production-enus/091a5a7b-c926-4b19-9c99-9d95a1df8562/images/icon_note.png)

Note

This release is in preview. Features described in this document don't become generally available until the latest general availability date that Salesforce announces for this release. Before then, and where features are noted as beta, pilot, or developer preview, we can't guarantee general availability within any particular time frame or at all. Make your purchase decisions only on the basis of generally available products and features. Linked documentation might not include the new features or the links in these release notes might not work yet.

Log all gifts received by your organization

Use the new GiftEntry object to enter gifts individually.

With Shield Platform Encryption, you can add another layer of security to these fields on the GiftEntry object.

- First Name
- Last Name
- Email
- Mobile Phone
- Home Phone
- Street
- City
- State / Province
- Country
- Organization Name

Log gifts in bulk

Use the new GiftBatch object to enter gifts in bulk.

Record gift transactions

Use the new GiftTransaction object.

Join a gift designation to a gift transaction

Use the new GiftTransactionDesignation object.

Record gift transaction designations

Use the new GiftDesignation object to assign a custom designation to a gift transaction.

Record gift transaction default designations

Use the new GiftDefaultDesignation to allocate gifts to the default designation.

Issue soft credits for a gift transaction

Use the new GiftSoftCredit object.

Issue full or partial donation refunds upon request

Use the new GiftRefund object.

Honor individuals or groups with a tribute

Use the new GiftTribute object.

Create donor gift commitments

Use the new GiftCommitment object.

Set gift commitment schedules

Use the new GiftCommitmentSchedule object.

Identify audience and outreach methods of campaigns

Use the new OutreachSourceCode object.

Track Campaign results

Use the new OutreachSumary object.

Summarize the giving histories of your donors

Use the new DonorGiftSummary object.

See a donor's financial assets and giving history

Use the new ContactProfile object.

SEE ALSO

- [Fundraising Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.246.0.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_standard_objects.htm)
- [Fundraising Data Model](https://developer.salesforce.com/docs/atlas.en-us.246.0.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_data_model.htm)