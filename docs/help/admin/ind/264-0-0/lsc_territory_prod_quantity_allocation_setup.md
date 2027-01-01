---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10ec5108b86716b35d58040b16f7b3669a4d6fa5f97e186c5116d65fc21cbd3e
title: Set Up Territory Product Quantity Allocations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_territory_prod_quantity_allocation_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_territory_prod_quantity_allocation_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26b277d55c4c9a626b074a60c6a0b50982cb2768dbe83b5593d2367268731e9f
description: Allocate sample products to a specific territory over a specified period. Use this feature to control the products that sales reps can access for sampling to healthcare professionals (HCPs).
products:
  - Life Sciences
release: "264"
---
# Set Up Territory Product Quantity Allocations

Allocate sample products to a specific territory over a specified period. Use this feature to control the products that sales reps can access for sampling to healthcare professionals (HCPs).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109747e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109747e64 ">To create, edit, and delete Life Sciences Customer Engagement data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109747e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you can allocate quantities:

- Define date ranges for allocations in the Time Period object.
- Create territories and products.
- Configure product territory alignments to control how you assign products to territories and to give the correct user access.

1. From the App Launcher, find and select **Territory Product Quantity Allocations**, and then click **New**.
2. Select the product and territory that you want to enforce this quantity allocation for.
    
    Define allocations at the lowest relevant level in the hierarchy where you manage samples.
3. Select or create a period during which to enforce the quantity allocation for this product and territory.
4. To determine how sales reps can disburse the product, select the allocation type.
    - To distribute samples to HCPs during visits, select **Drop**.
    - To ship samples directly to HCPs, select **Ship**.
5. Define the quantities to enforce.
    - **Allocated Quantity**: The amount of the sample product allocated to the territory for the selected time period.
    - **Adjustment Quantity**: The amount to adjust the allocated quantity.
    - **Ordered Quantity**: The total amount ordered and available for distribution in the territory.
    - **Max Disbursement Limit Quantity**: The maximum amount that a sales rep can disburse in a given visit.
6. Save your changes.

After field reps submit or sign a visit, Salesforce updates the territory product quantity allocation records. The debited quantity shows the amount disbursed or shipped to HCPs, and Salesforce calculates the remaining quantity to reflect the disbursement. Validation and debiting for Direct to Practitioner shipments only apply to territory product quantity allocation records with the Ship allocation type. To enforce quantity limits, create a Ship allocation for each product, territory, and time period.

To monitor allocations, track usage, and identify any discrepancies, we recommend setting up reports and dashboards.