---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11b1711c17bdf07edf6f3285e5b4cf657be46953ba7122ba54b45529727bc809
title: Configure Pricing Parameters for Standard Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_configure_pricing_action_parameters_for_standards_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_action_parameters_for_standards_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c8ea3995d12f95e0c47e19e990d2263110d7df07b680ef003c7cfa9fce3c0ee
description: To ensure that the standard pricing action button functions properly, define pricing parameters that connect it to a context definition, the context's mapping, and the pricing procedure for calculating product prices.
products:
  - Revenue Cloud
release: "264"
---
# Configure Pricing Parameters for Standard Objects

To ensure that the standard pricing action button functions properly, define pricing parameters that connect it to a context definition, the context's mapping, and the pricing procedure for calculating product prices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165503e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165503e38 ">To create pricing parameters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165503e38 ">
              <p style="margin-bottom:0;">Salesforce Pricing Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important This prerequisite is only applicable to the objects that have the standard pricing actions. The objects are Quote, Order, Contract, Case, and Opportunity.

1. From Setup, in the Quick Find box, enter Pricing Action Parameters, and then select **Pricing Action Parameters**.
2. On the Pricing Action Parameters page, click **New**.
3. Specify these details.
    1. Select the object name. 
        
        The list of objects displayed here are the standard objects supported by Salesforce Pricing (Quote, Order, Contract, Case, Opportunity).
    2. Select the context definition. 
        
        You must select an extended context definition. This context definition must have nodes, attributes, and tags. To extend base context definition, see [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.qocal_extend_and_use_sales_transaction_context_definition.htm&language=en_US&type=5).
    3. Select context mapping. 
        
        Map the tags to the correct Salesforce objects. To prevent pricing calculation errors, select a mapping that matches your target object type.
    4. Select the pricing procedure that performs the pricing policies.
    5. Set the date range. The Effective From date specifies the date and time from when the pricing parameter is applied to an object. The Effective To date is optional.
4. Save your changes.
    
    ![Create Pricing parameter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_action_parameter.png)