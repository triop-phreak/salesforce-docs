---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8346f1aaf459454c5549d48c35567f333ff2ccb8f7716c8c2884950e55dbc7f5
title: Configure Single Sign-On (SSO) Tenant ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_config_sso_tenant_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_config_sso_tenant_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04762616565b21ee9a9e505160a7fb2f3168eb202371791b77fd84b6dc7d0af0
description: The SSO Tenant ID is a unique identifier for your Microsoft Entra ID account. Retail Cloud CMS uses the ID to restrict authentication to Microsoft Entra ID.
products:
  - Commerce
release: "264"
---
# Configure Single Sign-On (SSO) Tenant ID

The SSO Tenant ID is a unique identifier for your Microsoft Entra ID account. Retail Cloud CMS uses the ID to restrict authentication to Microsoft Entra ID.

1. Log in to the Microsoft Entra Admin Center and go to **App registration > Overview**.
2. Copy the Directory (tenant) ID.![The Directory (tenant) ID that you need to copy.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cm_config_directory_tenant_id.png)
3. Log in to Point of Sale CMS and go to **Advanced > Merchant Configuration**.
4. To edit the configuration, click the pencil icon.
5. Go to the **General Settings** tab.
6. Paste the Directory (tenant) ID into the Single Sign-on (SSO) Tenant ID field. If you have multiple regions in CMS, we recommend configuring the Directory (tenant) ID for all regions so you can switch between regions.
7. Save your changes.