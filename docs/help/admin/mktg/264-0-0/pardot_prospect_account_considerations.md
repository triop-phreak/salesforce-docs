---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55fc49e28d0c618a28b92317fea462ae5988eea5cd971167861e9bccd5d8369e
title: Prospect Account Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_prospect_account_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_account_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92834d503aa1ada608201a46176983d7f3dbb6507cb834c1c54abdb3e84edaf2
description: When using prospect accounts in Account Engagement, keep these considerations in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Prospect Account Considerations

When using prospect accounts in Account Engagement, keep these considerations in mind.

- When you have a Salesforce connector, prospect account fields are read-only in Account Engagement. Manage prospect accounts in Salesforce.
- For an account record to sync, it must be linked to a prospect record that is syncing with a Salesforce contact.
- Account updates sync to Account Engagement separately from the prospect sync process.
- When a prospect is associated with an account in Salesforce, the value for the company field comes from the account. Account Engagement can’t override this field value, regardless of the field’s sync behavior.
- You can use an account’s assigned user as the from address in list emails.
- Default account fields that are blank in Salesforce don’t appear on the account record in Account Engagement.
- Default account fields are mapped between automatically. Manually map custom account fields that you create.
- You can use account fields in automation and segmentation rules.