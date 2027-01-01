---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a1de988076e8f6f0e079e28150e96209b103f6d60cc1e95c486ab02369c6e9e
title: Configure Pricing Procedure for Work Order Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_woe_configure_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_configure_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56ac8893beab7e8e78083101a5e4bf4bc8c33c7431fa1e04a73801e52ebc6d9d
description: Pricing procedures use pricing elements where each element forms a step in a pricing procedure.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Pricing Procedure for Work Order Estimation

Pricing procedures use pricing elements where each element forms a step in a pricing procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18383e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18383e70 ">To set up Salesforce Pricing</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18383e70 ">Salesforce Pricing admin AND Salesforce Pricing Manager AND Salesforce Pricing Design
              Time User</td>

          </tr>
        </tbody>
      </table>

Follow these steps to create a pricing procedure.

1. From the App Launcher, find and select **Pricing Procedures**.
2. Click **New**.
3. Specify these details.
    
    1. Name: Enter Work Order Est Default Pricing Procedure.
    2. API Name: Gets auto populated.
    3. Usage Type: Select **Pricing**.
    4. Context Definition: Select the default value **WorkEstimationCoveragesContext**, or a custom context definition that you created.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)
    
    Note Make sure the pricing procedure name matches exactly as specified in this step. If you need to use a different pricing procedure name, refer to [Use Salesforce Pricing with Custom Pricing Procedure for Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_use_salesforce_pricing_with_custom_pricing_procedure.htm&release=264.0.0&type=5 "You can modify the settings for the container that hosts the Lightning Web Components (LWCs) for the Work Order Estimation. The instructions provided here are for OmniScript, the default container, but you can customize these steps for other orchestration containers if necessary.").
4. Click **Save**.
    
    The priciing procedure is created.
5. On the Details tab, in the Pricing Procedure Versions section, click the first version of the pricing procedure. For example, Work Order Est Default Pricing Procedure V1.
    
    Pricing Procedure Builder opens in a new tab.