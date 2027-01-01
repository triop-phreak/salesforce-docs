---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be32452e9856aff22dce575b6241120e5b79cecbbafabff200d86895c0e61743
title: Why Can't I See Some Buttons and Links?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/faq_general_why_cant_i_see.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.faq_general_why_cant_i_see.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88b52c016f466ca5c54a66073c76304b1ee53673b6a1c8f27a019e097fda9381
description: Buttons and links only display for users who have the appropriate permissions to use them.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Why Can't I See Some Buttons and Links?

Buttons and links only display for users who have the appropriate permissions to use them.

For example, users who do not have the “Delete” permission on opportunities do not see the **Delete** button on an opportunity detail page. They also don’t see the **Del** link on an opportunity related list.

## Salesforce Classic

he **Sharing** button lets users grant other users access to a record beyond the organization-wide defaults or sharing rules. You can easily remove this access after it’s no longer needed.

You have access to the **Sharing** button when your sharing model is either Private or Public Read Only for a type of record or related record. For example, the **Sharing** button may appear on an account even though your organization-wide default for accounts is Public Read/Write, if your organization-wide default for related opportunities is Public Read Only.

When the button is available on the page layout, administrators see the button on all records. Non-administrators see this button on records that only they own.