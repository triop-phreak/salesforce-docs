---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5e0587ab34a7fbe70b04f340e7a5b809a2b6e086a59383856e0fee85b0eb4ca
title: Account Manager 1.31.38
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_1_31_38_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_38_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cd66c6b193ff3238c8189d687a0ada2c297bd16d8a25dcbc7fb7cc9f935cade
description: The B2C Commerce Account Manager 1.31.38 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager 1.31.38

The B2C Commerce Account Manager 1.31.38 release.

## Release Highlights

- In this release, we improve the user interface for Multi Factor Authentication (MFA) management, and we improve the validation of API scopes when defining API clients.

- **[Improved User Interface for Multi Factor Authentication (MFA) Management](https://help.salesforce.com/s/articleView?id=commerce.account_manager_release1_31_38_w7956991_pd.htm&release=264.0.0&type=5)**  
    We improved the Organization Detail page in two ways. You can now use sliders to set password policy values. And you can easily view which roles have MFA enabled, instead of selecting checkboxes. This user interface is similar to that of the User Detail page.
- **[Improved Scope Assignment for API Clients](https://help.salesforce.com/s/articleView?id=commerce.account_manager_release1_31_38_w7957101_pd.htm&release=264.0.0&type=5)**  
    Each API client requires a scope assignment, either a default scope or one or more allowed scopes that you specify. Account Manager now validates your scope assignments before saving the API client.