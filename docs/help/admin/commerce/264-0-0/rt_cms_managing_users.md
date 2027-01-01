---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0390c5cb596e5f821855167181bd25de095ffc5dbb159075552406bfc0f508bf
title: Managing Point of Sale CMS Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_managing_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_managing_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06c9c84d50787e65b69e8cdbdc7b84ed48c9ba6e3835b3ac5c8ba25041f8466f
description: Manage access to the Content Management System (CMS) by adding or removing users.
products:
  - Commerce
release: "264"
---
# Managing Point of Sale CMS Users

Manage access to the Content Management System (CMS) by adding or removing users.

## Adding Users to Point of Sale CMS

Create a corresponding user in the CMS for each user in Azure AD (that is, if the merchant creates user@example.com in Azure AD, add that same user to the CMS under the CMS Users section). For more information, see[Add a Point of Sale CMS User](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_create_cms_users.htm&release=264.0.0&type=5 "As an Admin, you can add users and assign roles and permissions.") .

![Add a Point of Sale CMS User](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_add_aure_ad_user.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Azure AD will only provide authentication and not authorization. Any role and permission-based access is configured solely in the CMS. For more information, see [Point of Sale CMS Roles](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_configure_cms_roles.htm&release=264.0.0&type=5 "Control user access in Point of Sale CMS with roles and permissions. Each CMS user has a role that determines their permissions.").

## Removing Users in Point of Sale CMS

To remove access to the CMS, remove the user from the CMS.

![Remove Point of Sale CMS User](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_remove_azure_ad_user.png)