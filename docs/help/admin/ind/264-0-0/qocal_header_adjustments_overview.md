---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 649e7b565f255d29713f2730e28eb5f0777031fc0bdd6e0422640844993a1357
title: Set Up Header Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_header_adjustments_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_header_adjustments_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d282c9a803d427f7b7402eb4b9f982961476b67788b1c07cb7a645a6db74ef90
description: Configure header adjustments to help your sales reps to apply discounts to an entire quote or order. Use the Discount Distribution Service (DDS) element in your pricing procedures to support this feature.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Header Adjustments

Configure header adjustments to help your sales reps to apply discounts to an entire quote or order. Use the Discount Distribution Service (DDS) element in your pricing procedures to support this feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162062e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162062e67 ">To create pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162062e67 ">Salesforce Pricing Design Time User permission set</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important You can’t apply discount distribution to a pricing procedure that was used to calculate a product's derived price. This means that you can't have a Derived Price and a Discount Distribution Service element within the same pricing procedure.

#### See Also

- [Apply Header Adjustments to Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_header_adjustments_use.htm&language=en_US)

## Option 1: Set Up Header Adjustments Without Derived Pricing

1. Clone your Transaction Management pricing procedure.
2. Open the version in Pricing Procedure Builder and delete any existing derived pricing elements.
3. Add constants for header distribution types.
    
    See [Create Constant Resources](https://help.salesforce.com/s/articleView?id=ind.pricing_create_constant_resource.htm&type=5&language=en_US).
    
    1. Constant DDS Amount - Type: **Text** and Value: **Amount**
    2. Constant DDS Percentage - Type: **Text** and Value: **Percentage**
    3. Constant DDS Override - Type: **Text** and Value: **Override**
4. Add a [List Group](https://help.salesforce.com/s/articleView?id=ind.pricing_list_group_list_operation.htm&type=5&language=en_US) and [Assignment](https://help.salesforce.com/s/articleView?id=ind.pricing_assignment.htm&type=5&language=en_US) for each discount type - Amount, Percentage, and Override.
5. Configure the [Discount Distribution Service element](https://help.salesforce.com/s/articleView?id=ind.pricing_discount_spread_service.htm&type=5&language=en_US) and map the header variables.
6. In Revenue Settings, turn on **Header Adjustments**.

## Option 2: Set Up Header Adjustments With Derived Pricing

1. Configure a separate pricing procedure specifically for the [Discount Distribution Service element](https://help.salesforce.com/s/articleView?id=ind.pricing_discount_spread_service.htm&type=5&language=en_US).
2. Create a Procedure Plan Definition for Quotes and another for Orders.
    
    See [Create a Custom Procedure Plan Definition](https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_custom_procedure_plan_definition.htm&type=5&language=en_US).
3. Add two sections to the plan for these calculations.
    - Standard Pricing
    - DDS Pricing Procedure
4. In Revenue Settings, turn on **Procedure Plan Orchestration for Pricing** and turn on **Header Adjustments**.