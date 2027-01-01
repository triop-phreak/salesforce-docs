---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30dcaffc54ee3fe78a13fd396604c81a51ae2c241fc3426cace04f660699f447
title: Configure the Pagination Settings of the Asset Viewer in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_the_pagination_settings_of_the_asset_viewer_in_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_the_pagination_settings_of_the_asset_viewer_in_enterprise_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b53de0c954f82ef3348b3664d410fda5610f936bc3696e8b1cccf696762affee
description: Configure the page size and page limit of the asset viewer in Enterprise Sales Management.
products:
  - Communications
release: "264"
---
# Configure the Pagination Settings of the Asset Viewer in Enterprise Sales Management (Managed Package)

Configure the page size and page limit of the asset viewer in Enterprise Sales Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Page size determines the maximum number of assets that your sales reps can see on a page. Page limit determines the number of pages that they can navigate through at a time by clicking the numbered page links at the bottom of the asset viewer.

1. To configure the page limit and page size, modify the `elementValueMap` node of the `b2bExpress_assetConfigData` integration procedure.
2. Save your changes and activate the integration procedure.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_example.png)

Example

Here's a sample JSON code of the `b2bExpress_assetConfigData` integration procedure. It is configured to show a maximum of five assets on a single page of the asset viewer and to show three numbered page links at a time that the sales reps can navigate through.

```json
"elementValueMap": {
        "pageSize": 5,
        "pageLimit": 3,
        "columnMap": [
            {
                "label": "Id",
                "topic": [
                    "All",
                    "Product Relationship"
                ],
                "valueMap": "Id",
                "visible": false
            },
```