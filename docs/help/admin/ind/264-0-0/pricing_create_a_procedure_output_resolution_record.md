---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e475f5e5ec3abafa7a8187787dc9abd816c091114f7a85ccca749c3bc2153622
title: Configure Pricing Resolution Strategies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_create_a_procedure_output_resolution_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_procedure_output_resolution_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a38a856cd39453bf1aea142522556c53bcb5f42b3a228309592376bae5724f4
description: To set a pricing resolution strategy, create a procedure output resolution record.
products:
  - Revenue Cloud
release: "264"
---
# Configure Pricing Resolution Strategies

To set a pricing resolution strategy, create a procedure output resolution record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37757e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37757e77 ">To create procedure output resolution records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37757e77 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

The main goal of creating a strategy is to define a formula to calculate the highest and lowest prices. The resources in the Formula section are based on the pricing element you’ve selected. If you specify a comma-separated list, the variables or resources are used as tiebreakers.

For example, if you define a formula as Min(List price, Priority), and two price books return the same list price, the price book with the priority tag value of lower numerical value is selected.

1. From the App Launcher, find and select **Price Management**.
2. From the app navigation menu, select **Procedure Output Resolutions**.
3. Click **New**.
4. Specify these details.
    
    1. Give your procedure output resolution record a name.
    2. Select your pricing element.
        
        You can select only the List Price, Price Tracking, and Price Adjustment Matrix elements.
    3. To define your pricing resolution strategy, enter a formula.
        
        To define your pricing resolution strategy, enter a formula. To define a formula, follow the steps below.
        
        1. Select a function in the **Search Function** field.
        2. Highlight the value within the brackets and delete it.
        3. Place your cursor in the brackets and then, select a resource from the **Select a resource** field.
            
            ![Resolution Formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_resolution_formula.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note The Stack and Sequence formula options appear only when you select the Price Adjustment Matrix element.
5. Save your changes.