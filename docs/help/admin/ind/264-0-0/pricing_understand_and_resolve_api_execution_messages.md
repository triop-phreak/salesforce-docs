---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e10cf917288c630bd87513bd439eaa9fb60342780306a4f19669ae0714f62a36
title: Resolve API Execution Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_understand_and_resolve_api_execution_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_understand_and_resolve_api_execution_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f333d8cd3f762b33d414fad47bd240d5c6c19b5ee89040e16fa9f4079fc0d46
description: Use the Debug Details tab to troubleshoot errors in the executed API.
products:
  - Revenue Cloud
release: "264"
---
# Resolve API Execution Errors

Use the Debug Details tab to troubleshoot errors in the executed API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition_rca_only"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67659e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67659e79 ">To view price logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67659e79 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

Here are some of the most common issues when your pricing API call fails.

1. If the failed pricing API was used to calculate a product's price, find the error details under the Debug Details tab.
    
    1. Under Debug Details, click **Pricing Procedure.**
    2. To find the reasons for success or failure of a line item, expand the line item.
    3. To resolve the error for a failed line item, follow the troubleshooting steps under the respective line item.
    
    In a typical pricing API call, pricing is calculated for multiple line items. Sometimes, one line item fails, but the others succeed. For example, if you use a Manual Discount element and enter an incorrect value for the Adjustment Type variable, the API call for that specific line item fails, while the other line items succeed.
    
    ![Debug details for multiple line items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_ops_console_multiple_API_response.png)![Debug details expanded for single line item](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_ops_console_multiple_API_responses_expanded.png)
2. If the failed API was used to calculate a product's derived price, check whether the error occurred in the discovery procedure, pricing procedure, or both.
    
    1. To identify and resolve the issue, under Debug Details, click **Discovery Procedure** and check the error message.
        
        The Discovery Procedure tab shows the details in JSON format.
    2. To check the issues based on source and derived products, and their execution information under Debug Details, click **Pricing Procedure** and follow the troubleshooting steps.
    
    ![Revenue Cloud Operations Console Derived Price](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_ops_console_disc_proc.png)
3. When a pricing procedure is executed, you may see an error status even if the error log is empty. This happens because a line item has not been executed for pricing.

#### See Also

- [Derived Price](https://help.salesforce.com/s/articleView?id=ind.pricing_derived_price.htm&language=en_US)
- [Discovery Procedures for Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_discovery_procedure_for_pricing.htm&language=en_US)