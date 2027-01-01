---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c68d314d711ce2c285d278e420502bcb330ec7b5468ef96872f0541e96f45bdf
title: Use Salesforce Pricing with Custom Pricing Procedure for Work Order Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_woe_use_salesforce_pricing_with_custom_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_use_salesforce_pricing_with_custom_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed5eda29310f7320cfd406f36d52c8a60068e16a5d273d6828a2c5131c424af6
description: You can modify the settings for the container that hosts the Lightning Web Components (LWCs) for the Work Order Estimation. The instructions provided here are for OmniScript, the default container, but you can customize these steps for other orchestration containers if necessary.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Use Salesforce Pricing with Custom Pricing Procedure for Work Order Estimation

You can modify the settings for the container that hosts the Lightning Web Components (LWCs) for the Work Order Estimation. The instructions provided here are for OmniScript, the default container, but you can customize these steps for other orchestration containers if necessary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34975e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34975e70 ">To configure Salesforce Pricing with a custom pricing procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34975e70 ">Omnistudio admin AND Salesforce Pricing admin AND Salesforce Pricing Manager AND
              Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

1. From the app launcher, select OmniScripts, and open ifs/WorkOrderEstimation.
2. Select the latest active version, and then click **New Version**.
3. In the Setup tab, under the Seed Data JSON section, modify these attributes, if necessary.
    
    **useDefaultPricing**
    
    **pricingProcedureName**
4. Turn on **useDefaultPricing** to enable the Salesforce Pricing API.
5. In the pricingProcedureName field, enter the API name of your custom pricing procedure.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)
    
    Note The default is Work\_Order\_Est\_Default\_Pricing\_Procedure.
6. Activate the new version and save your changes.