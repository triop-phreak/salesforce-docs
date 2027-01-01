---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8eb3be87c8ba21c9c2923e900edf9454ee056c34b6d24e4227e87252f8657903
title: Create Franchise Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_create_franchise_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_create_franchise_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64adfccf84bee607f7bf33e95122c7121236e7e48ac58a51218de6bec77d6a58
description: After enabling franchises, create franchise groups in Point of Sale CMS to represent distinct franchise entities.
products:
  - Commerce
release: "264"
---
# Create Franchise Groups

After enabling franchises, create franchise groups in Point of Sale CMS to represent distinct franchise entities.

1. In CMS, go to **Store Management | Franchise Management**.
2. Click **Create**.
3. Enter the following information:
    
    | Field | Required | Description |
    | --- | --- | --- |
    | Franchise ID | Yes | Unique identifier for the franchise |
    | Franchise Name | Yes | Display name for the franchise group |
    | Address | Yes | Primary address for the franchise |
    | Tax ID | No | Tax identification number for the franchise |
4. Save your changes.

![Screenshot showing Create Franchise Group form with fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_createfranchise.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Each franchise group represents a distinct franchise entity. Create one group per franchise operator.

#### See Also

- [_Salesforce Help:_ Manage Franchises in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_manage_franchises.htm&release=264.0.0&type=5 "Franchise management in Point of Sale enables centralized oversight of corporate-owned and franchise stores while granting franchise operators controlled access to their specific locations.")