---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ecad08f8c92553716eab9acfe95be35d474618a92dedd0dde592e1834e091f1
title: Account Manager 1.31.115
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_1_31_115_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_115_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a717fa1e4eecdc9e5367bf91bec237ecb3bcee0bf2fad0ef6123952363dee52
description: "The B2C Commerce Account Manager 1.31.115 is available on June 28, 2023. This release delivers:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager 1.31.115

The B2C Commerce Account Manager 1.31.115 is available on June 28, 2023. This release delivers:

- Security Fixes
- Bug Fixes
- Infrastructure Updates

- **[Automatic Removal of Deleted Account Manager Users](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_account_manager_auto_delete_users.htm&release=264.0.0&type=5)**  
    Account Manager users who are in a deleted state are automatically removed after 180 days.
- **[Specify Enhanced Domain Names In Account Manager](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_account_manager_enhanced_domain_names.htm&release=264.0.0&type=5)**  
    You can now configure Identity Federation with Salesforce Identity in Account Manager using supported enhanced domain names. You can specify the organization MyDomain subdomain name in Salesforce Core. The default domain suffix is my.salesforce.com. If the identity federation is allowed or enforced, you can change the value. For example, if you use a Salesforce Core sandbox, you can use sandbox.my.salesforce.com as the domain suffix.
- **[Switch to JWT Access Tokens](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_account_manager_switch_to_jwt_access_tokens.htm&release=264.0.0&type=5)**  
    Starting Thursday, June 28 2023, Salesforce will no longer support the use of UUID token formats for API Clients in Commerce Cloud Account Manager. New API clients now only support the JWT access token format.