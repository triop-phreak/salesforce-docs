---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 363d72184d33cd7198f8f4692843bd44e14851e1b090748c6ed257138a29957c
title: GM Give Grantseekers Access to Submit Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_give_users_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_give_users_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ad6fce7e542c8f83577361c1e9028fe04ef1673bc843ff709d3a447f0886fa7
description: Set up sharing sets to define how your users access the grants portal.
products:
  - Nonprofit
release: "264"
---
# GM Give Grantseekers Access to Submit Applications

Set up sharing sets to define how your users access the grants portal.

- **[Give Access to Submit Applications](https://help.salesforce.com/s/articleView?id=sfdo.gm_give_users_access.htm&release=264.0.0&type=5)**  
    To submit an application, grantseekers need Read access to their User record in order to transfer ownership from the site user to a default internal user. This allows grantseekers to view their submitted application.

## Give Access to Submit Applications

To submit an application, grantseekers need Read access to their User record in order to transfer ownership from the site user to a default internal user. This allows grantseekers to view their submitted application.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_note.png)

Note Every org is unique, and giving Public Read Only access on the User object’s default external access may expose fields and data you otherwise would not want visible to site users. We recommend testing in a Sandbox org first.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/setup.png), then click **Setup**.
2. Enter Sharing in the Quick Find Box, then click **Sharing Settings**.
3. Click **Edit**.
4. Select **Public Read Only** as the Default External Access on the User object.
5. Click **Save**.