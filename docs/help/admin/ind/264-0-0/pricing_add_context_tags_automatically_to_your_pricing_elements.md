---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c96d59f5701792cc38ddfe5f2060c2418db7bcc8ccd99ca5cdebee9910bb1bc
title: Update Context Tags to Pricing Elements with Einstein AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_add_context_tags_automatically_to_your_pricing_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_add_context_tags_automatically_to_your_pricing_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba7e3e385034e7f93ed24576829789600ec51d0a5b5796733fe928380d85cb8b
description: On a pricing element, get gen AI to suggest and map variables to context tags.
products:
  - Revenue Cloud
release: "264"
---
# Update Context Tags to Pricing Elements with Einstein AI

On a pricing element, get gen AI to suggest and map variables to context tags.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> where Salesforce Pricing is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d228164e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228164e75 ">To create pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228164e75 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228164e75 ">To use gen AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228164e75 ">Prompt Template User</td>

          </tr>
        </tbody>
      </table>

1. Create a pricing procedure and add a pricing element. See [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?language=en_US&id=ind.pricing_configure_your_pricing_procedure.htm&type=5).
2. To map your context tags, select **Auto Populate Context Tags**.
    
    To check the accuracy of the updated tags, hover on the indicator next to the variable fields to see the confidence score.
    
    ![Auto Populate Context Tags](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/254_pricing_gen_ai_mapping.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Context tags can't be mapped automatically for these pricing elements:
    
    - Discount Distribution Service
    - Formula Based Pricing
    - Stop Pricing