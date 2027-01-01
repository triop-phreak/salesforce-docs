---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e1a1694abeb85a4a05fc9dfd4053226966ea8ef13273d99cbc0e0c2e67d852e
title: Create Multiple User Accounts with Subaddressing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_subaddressing.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_subaddressing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 718d929efd2c1508f7b1b75d32059ea35857fe520efb45633a55d32e4e6a0e70
description: Use a single email inbox for multiple user accounts and assign specific roles based on the subaddress. Enhance security and simplify partner management by creating customer-specific subaddresses with limited roles, giving partners a single email inbox with distinct, traceable accounts for each customer relationship. You can also create separate user accounts for different functions, such as development, testing, and administration. Before setting up this feature, confirm that your email provider supports email subaddresses.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create Multiple User Accounts with Subaddressing

Use a single email inbox for multiple user accounts and assign specific roles based on the subaddress. Enhance security and simplify partner management by creating customer-specific subaddresses with limited roles, giving partners a single email inbox with distinct, traceable accounts for each customer relationship. You can also create separate user accounts for different functions, such as development, testing, and administration. Before setting up this feature, confirm that your email provider supports email subaddresses.

**Where:** This change applies to Account Manager for B2C Commerce.

**How:** When you enter the email address for a new user account, include a + sign and a unique string after the original, base username of the email address. For example, a partner account with a unique subaddress for a specific customer can follow the pattern: username+customer@partner.com. Assign roles to the subaddress account based on the access they need.

#### See Also

- [_Salesforce Help_: Manage Access of Partner Accounts in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_manage_partner_access.htm&language=en_US)
- [_Salesforce Help_: Create a User Account in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_create_user.htm&language=en_US)