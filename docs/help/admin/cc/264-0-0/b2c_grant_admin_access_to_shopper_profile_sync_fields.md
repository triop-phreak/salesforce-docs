---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79c3040ef8a077f121414bb23408cc275a3ac4f3fe9c6021f10b870f5651a08e
title: Grant Admin Access to Shopper Profile Sync Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_grant_admin_access_to_shopper_profile_sync_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_grant_admin_access_to_shopper_profile_sync_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 132f09332948bae0f09551a1851b3880e4fdae6be8490373f4ad1ed86280aacb
description: B2C Commerce Shopper Profile Sync writes to several system-controlled fields on person account and contact records. These fields aren't editable by administrators under normal conditions. To support migration, you can grant a temporary permission that lets an admin modify them.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Grant Admin Access to Shopper Profile Sync Fields

B2C Commerce Shopper Profile Sync writes to several system-controlled fields on person account and contact records. These fields aren't editable by administrators under normal conditions. To support migration, you can grant a temporary permission that lets an admin modify them.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Grant this access only during the migration. Then remove it so the fields return to their protected, system-only state.

How to Enable Access

1. Log in to your [connected Salesforce org](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&language=en_US).
2. In Setup, go to **Profiles** | **your user profile** | **System Settings**.
3. Select **Change access to Shopper Profile Sync fields**.
4. Save the profile.

**What This Permission Grants**

Temporary create and edit access to the following fields on person accounts and contacts:

- CommerceCustomerReference: the Customer ID from B2C Commerce.
- CommerceGroupReference: the Customer List ID from B2C Commerce.
- CommerceOrganizationReference: the realm and instance of the B2C Commerce organization the shopper originated from.

**After Migration**

Remove this permission after the migration is complete. These fields function as system-managed identifiers. Leaving the access turned on risks unintended changes that can break the link between Salesforce records and their corresponding B2C Commerce shoppers.

#### See Also

- [Attribute Mappings for Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_attribute_mappings_for_shopper_profile_sync.htm&release=264.0.0&type=5 "Attribute mappings define which shopper attributes sync between B2C Commerce and your Salesforce org.")
- [Troubleshoot Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshoot_shopper_profile_sync.htm&release=264.0.0&type=5 "Use these troubleshooting steps to diagnose and resolve issues with B2C Commerce Shopper Profile Sync.")