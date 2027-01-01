---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef512c141ee439e099b30f86e221c1b260c152128a36cd5c90324fb564172a89
title: Select Pricing Procedures for Salesforce Pricing and Product Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_pricing_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_pricing_selection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9499ad5892986d6b4a279a3c987dd026d3295fcd2ec45eaa5eda0f9003c12bf4
description: After admins activate the pricing procedures that calculate ad placement and service prices in media plans and orders, and list product prices during product selection in a media plans and media proposals, admins must select the pricing procedures as the ones to use in Salesforce Pricing and Product Discovery.
products:
  - Media
release: "264"
---
# Select Pricing Procedures for Salesforce Pricing and Product Discovery

After admins activate the pricing procedures that calculate ad placement and service prices in media plans and orders, and list product prices during product selection in a media plans and media proposals, admins must select the pricing procedures as the ones to use in Salesforce Pricing and Product Discovery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35201e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35201e62 ">To set up Salesforce Pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35201e62 ">Salesforce Pricing Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35201e62 ">To set up Product Discovery:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35201e62 ">Product Discovery Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce Pricing Setup, select the pricing procedure that you created by cloning Revenue Management Default Pricing Procedure.
    
    See steps 4 and 5 in [Clone and Select a Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_set_default_pricing_procedure.htm&language=en_US).
2. In Salesforce Pricing Setup, complete these additional setup tasks:
    1. [Sync Pricing Data in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.pricing_sync_pricing_data.htm&language=en_US).
    2. [Activate Price Waterfall for API Responses](https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_price_waterfall_salesforce_pricing.htm&language=en_US).
3. In Set Up Salesforce Pricing on the Revenue Setting page, select the pricing procedure that you created by cloning Revenue Management Default Pricing Procedure.
4. In Product Discovery Settings, complete these setup tasks:
    
    1. Select the context definition that you created by extending the ProductDiscoveryContext context definition.
    2. Turn on Select Pricing Procedure and select the pricing procedure that you created by cloning Product Discovery Pricing Procedure.
    
    See [Configure Product Discovery Settings](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_product_discovery.htm&language=en_US).