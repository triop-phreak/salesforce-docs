---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45407b96aea5f3b2d81943803afa7b809c783e51040d1d60673d29d48bd1d137
title: Configure Territory Product Allocation Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_territory_product_allocation_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_territory_product_allocation_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3d7f8f02babf6051bf2a0dc98c834f52d85a66dec32726fc7e1e9d43f2ba85a
description: Limit the quantity of samples field reps can distribute based on territory-level allocation plans and per-visit limits.
products:
  - Life Sciences
release: "264"
---
# Configure Territory Product Allocation Validation

Limit the quantity of samples field reps can distribute based on territory-level allocation plans and per-visit limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d56702e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56702e67 ">Manage Time Period and Territory Product Quantity Allocation records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56702e67 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56702e67 ">Access the Admin Console to turn on and configure territory quantity allocation
              validation settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56702e67 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

First, [set up Territory Product Quantity Allocation records](https://help.salesforce.com/s/articleView?id=ind.lsc_territory_prod_quantity_allocation_setup.htm&release=264.0.0&type=5 "Allocate sample products to a specific territory over a specified period. Use this feature to control the products that sales reps can access for sampling to healthcare professionals (HCPs).") to control the products that sales reps can access for sampling to healthcare professionals (HCPs).

- For records with the **Ship** allocation type, which represent Direct to Practitioner shipments, define these quantities.
    - **Allocated Quantity**
    - **Maximum Disbursement Limit Quantity**
- For records with the **Drop** allocation type, where field reps distribute samples to HCPs during visits, define the **Maximum Disbursement Limit Quantity**.

The **Allocated Quantity** field applies only to Ship allocations. Salesforce validates Drop samples against physical inventory records. If no Ship allocation exists for a product and territory, Salesforce skips Direct to Practitioner validation when field reps submit visits.

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Visit Administration**, and then select **Visit Settings**.
3. Under Samples and Items Settings, select **Validate territory quantity allocation**.
4. For **Territory Quantity Allocation Validation Mode**, select **Error** or **Warning**.
    
    - **Error** prevents field reps from exceeding their territory allocations or per-visit limits.
    - **Warning** alerts reps, but they can still proceed.
5. Save your changes.