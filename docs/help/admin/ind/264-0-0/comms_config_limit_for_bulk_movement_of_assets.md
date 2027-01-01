---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8586c235fc8fb2aa4fcf66785a9d384f42ede495a581893552bad491fcbfc464
title: Set Limit for Bulk Movement of Assets (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_config_limit_for_bulk_movement_of_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_config_limit_for_bulk_movement_of_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a72f9aff3ab20051daaad75cfa72364cb789209d09a25aef0732a975fdbc7b8
description: Adjust settings to control the number of assets that can be processed together when adding them to a quote.
products:
  - Communications
release: "264"
---
# Set Limit for Bulk Movement of Assets (Managed Package)

Adjust settings to control the number of assets that can be processed together when adding them to a quote.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
2. On the OmniStudio Layouts & Cards page, open the getAssetConfigData integration procedure.
3. Open the Properties tab for the responseData action.
4. Find the syncAssetToQuoteThreshold component.
    
    This element sets the number of assets to be included in asynchronous operations when you add assets to a quote. Configure this value according to your requirement.
5. Save your changes.

#### See Also

- [Add Assets to a Quote in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_add_assets_to_quote.htm&release=264.0.0&type=5 "Select assets in the asset viewer and add them to new or existing quotes of the business account. Edit, delete, or remove assets as needed.")