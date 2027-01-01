---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86a51536213c5e2127502716e4d7f4d4a6d6e9510262272a9d976f2866693dbc
title: Add Context Tag Mappings to the Discovery Procedure Map Line Item Element Using JSON
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_advanced_line_discovery_map_line_json_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_advanced_line_discovery_map_line_json_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99f1f402739af692d3e81d903abe46e6b2a47c90b862b401e415df8401de4748
description: To configure a discovery procedure to use advanced detail line pricing with derived-pricing products, copy and paste the map line item for derived pricing JSON to a discovery procedure in Revenue Pricing.
products:
  - Revenue Cloud
release: "264"
---
# Add Context Tag Mappings to the Discovery Procedure Map Line Item Element Using JSON

To configure a discovery procedure to use advanced detail line pricing with derived-pricing products, copy and paste the map line item for derived pricing JSON to a discovery procedure in Revenue Pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105837e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105837e74 ">To set up and use advanced detail line pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105837e74 ">
              <p>Salesforce admin</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Pricing Design Time User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Discovery Procedures**, and then select a discovery procedure to update.
2. Add two new elements to the discovery procedure to price derived products: Discovery Settings and Map Line Item.
3. Add the context tag mappings to the map line item using this JSON.
    
    ```json
    {"componentName":"Map Line Item","businessKnowledgeModelName":"BreakdownLineMapping","usageType":"PricingDiscovery","elementAttributes":null,"parameters":null,"inputVariablesMappingText":{"section-0-input1":"LineItem","section-1-input1":"EffectiveFrom","section-2-input1":"EffectiveTo","section-3-input1":"DerivedPricingAttribute","section-0-output":"SalesTrxnItemDetailSource","section-1-output":"ItemDetailEffectiveFrom__std","section-2-output":"ItemDetailEffectiveTo__std","section-3-output":"ItemDetailDerivedPricingAttribute__std","sectionCount":"4","sectionJsonString1":"{"whereConditions":[{"field":{"dataType":"Text","name":"section-0-input1","value":"LineItem","allowCompatibleDataTypes":true},"value":{"dataType":"Text","name":"section-0-output","value":"SalesTrxnItemDetailSource","allowCompatibleDataTypes":true}}]}","sectionJsonString2":"{"whereConditions":[{"field":{"dataType":"DateTime","name":"section-1-input1","value":"EffectiveFrom","allowCompatibleDataTypes":true},"value":{"dataType":"DateTime","name":"section-1-output","value":"ItemDetailEffectiveFrom__std","allowCompatibleDataTypes":true}}]}","sectionJsonString3":"{"whereConditions":[{"field":{"dataType":"DateTime","name":"section-2-input1","value":"EffectiveTo","allowCompatibleDataTypes":true},"value":{"dataType":"DateTime","name":"section-2-output","value":"ItemDetailEffectiveTo__std","allowCompatibleDataTypes":true}}]}","sectionJsonString4":"{"whereConditions":[{"field":{"dataType":"Boolean","name":"section-3-input1","value":"DerivedPricingAttribute","allowCompatibleDataTypes":true},"value":{"dataType":"Boolean","name":"section-3-output","value":"ItemDetailDerivedPricingAttribute__std","allowCompatibleDataTypes":true}}]}"},"outputVariablesMappingText":{}}
    ```
4. Save your changes.