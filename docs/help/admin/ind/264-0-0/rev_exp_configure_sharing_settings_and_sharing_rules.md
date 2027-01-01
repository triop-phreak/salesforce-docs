---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e06ea56990879f05fab6ec538ae7fd5fed1d992d1f23c8a2716385c8ce877d9e
title: Configure Sharing Settings and Sharing Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_exp_configure_sharing_settings_and_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_exp_configure_sharing_settings_and_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a2a86a38bd6a6d991a97150ec6718dadcf444a9fa624fec10058b629f64944a
description: Give Experience Cloud site users access to Revenue Cloud records, such as quotes, orders, invoices, and usage data, that a permission set alone doesn't expose.
products:
  - Revenue Cloud
release: "264"
---
# Configure Sharing Settings and Sharing Rules

Give Experience Cloud site users access to Revenue Cloud records, such as quotes, orders, invoices, and usage data, that a permission set alone doesn't expose.

Permission Sets and profiles control what a user could see if they had access to a record. Sharing settings control which records they actually have access to. Both are required. A Permission Set with full Read access on Quotes still shows an empty list if sharing settings don't expose any quote records to the partner or customer user.

1. From Setup, in the Quick Find box, enter Security, and select **Sharing Settings**.
2. Click **Edit**.
3. For each Revenue Cloud object your partners and customers need, set the Default External Access (organization-wide default) appropriate to your data model.
    
    This is commonly Private for customer-specific records like Quotes, Orders, and Invoices, or Public Read Only for shared reference records.
4. Save your changes.
5. Configure record-level sharing for authenticated external users.
    
    |  |  |
    | --- | --- |
    | Sharing Sets | Create Sharing Sets on the Sharing Settings page to grant Partner Community and Customer Community Plus users access to Quotes, Orders, Assets, and Invoices associated with their Account or Contact record. |
    | Role Hierarchy / Manual Sharing | Because both Partner Community and Customer Community Plus licenses support roles, you can also control access using external role hierarchies, sharing rules (for role-based users), or manual sharing. |
6. f you also configured a guest user, scroll to Sharing Rules, click **New** for the relevant object, set the rule type to Guest user access, based on criteria, and specify the field, operator, and value criteria that determine which records guests can see.
7. Save your changes.

You've now completed the setup end to end. Test with both a Partner Community user and a Customer Community Plus user before rolling this out.