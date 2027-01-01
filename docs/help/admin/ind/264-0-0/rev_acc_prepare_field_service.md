---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 180718d772de2aa2a3b88a629b5e289d01f3311b51f5cf178c2c257858e973f1
title: Prepare Field Service Work Order Fulfillment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_prepare_field_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_prepare_field_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a4715e45a137c2d8a4ee202d851961b3217431aa47065911f9a6a60ce773b5e
description: Assign the Connect Fulfillment to Field Service permission set, confirm the work type and price book entries, and add the step group to products that need field work.
products:
  - Revenue Cloud
release: "264"
---
# Prepare Field Service Work Order Fulfillment

Assign the Connect Fulfillment to Field Service permission set, confirm the work type and price book entries, and add the step group to products that need field work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:31.948881789137378%">
          <col style="width:68.05111821086261%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d96023e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96023e79 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96023e79 ">Assign Permission Sets AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Install the bundle, and then either create a work type named Installation or plan to change the step to the name of an existing work type.

1. Assign Connect Fulfillment to Field Service to the users who run fulfillment and review work orders.
2. Confirm that a work type matches the name on the Create Work Order step. The default name is Installation.
3. Confirm that each product that needs field work has an active price book entry.
4. Add the Work Order Fulfillment step group to the fulfillment plan or decomposition for those products.
5. Run a test order and confirm that the work order is created and that completing it updates Field Service Status.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example To use a different work type or priority, update the Create Work Order step.

#### See Also

- [Define Orchestration Plan Components](https://help.salesforce.com/s/articleView?id=ind.dro_define_orchestration_components.htm&type=5&language=en_US)
- [Submit Orders for Decomposition and Order Fulfillment](https://help.salesforce.com/s/articleView?id=ind.dro_run_time_administration.htm&type=5&language=en_US)