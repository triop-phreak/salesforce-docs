---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c19efb6414f414e4d200c9150eda4f994117fe896a8a7dbcd4fa07487a7d4400
title: Changed Objects and Fields for Fundraising
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fundraising_new_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_new_changed_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ee9bc5dfd25b7a897c6c51eccfab907c8ec693935cf57a97baf9b2f69dfcd1a
description: Do more with the updated Fundraising objects.
products:
  - Cross Cloud
release: "262"
---
# Changed Objects and Fields for Fundraising

Do more with the updated Fundraising objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note If you're an existing customer and you don't see the new or changed fields, then ask your Salesforce admin to add the fields in the page layout of the respective objects.

Confirm successful NextGen gift commitment processing

Use the new LastNextGenCmtProcError and the LastNextGenCmtProcDtTm fields on the GiftCommitment object.

Process gifts by using the NextGen commitment processor

Use the new IsNextGenCmtProcParallel and CmtProcMaxBatchSize fields on the FundraisingConfig object.

Specifies the Grateful Person Involvement type of constituent role

Use the new `Grateful Person Involvement` value on the RoleType field on the ConstituentRole object.