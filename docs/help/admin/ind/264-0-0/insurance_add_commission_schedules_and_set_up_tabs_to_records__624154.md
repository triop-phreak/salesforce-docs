---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16a4740bc7cdb4df777fb6df77f52d438afd6c3174408df08f527a020035f92d
title: Add Commission Schedules and Set Up Tabs to Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_commission_schedules_and_set_up_tabs_to_records__624154.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_commission_schedules_and_set_up_tabs_to_records__624154.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ab60c0448f760046a8c1b3bb8564692de734b121e249baa277659b3ef8e6352
description: Add tabs to record pages so your users can configure commission schedules and view commission assignments.
products:
  - Insurance
release: "264"
---
# Add Commission Schedules and Set Up Tabs to Records

Add tabs to record pages so your users can configure commission schedules and view commission assignments.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d214175e40">
              <p style="margin-bottom:0;">Page</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d214175e46">
              <p style="margin-bottom:0;">Tab Custom Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d214175e52">
              <p style="margin-bottom:0;">Tab Component</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d214175e40 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Tab Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d214175e46 ">
              <p style="margin-bottom:0;">
                <kbd>Commission Schedules</kbd>
              </p>
            </td>

            <td data-label="Tab Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d214175e52 ">
              <p>
                <strong class="uicontrol">Insurance Commission Schedule Assignment</strong>
              </p>
              <p style="margin-bottom:0;">For the <strong class="uicontrol">Current Record Relationship Field in Assignment</strong> property, enter <kbd>Product2Id</kbd>. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d214175e40 ">
              <p style="margin-bottom:0;">Producer</p>
            </td>

            <td data-label="Tab Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d214175e46 ">
              <p style="margin-bottom:0;" id="insurance_add_commission_schedules_and_set_up_tabs_to_records__624154__uuid-4695b0dd-4c5c-df4d-8cf7-7317007d51bd_para-idm3303248123167764"><a name="insurance_add_commission_schedules_and_set_up_tabs_to_records__624154__uuid-4695b0dd-4c5c-df4d-8cf7-7317007d51bd_para-idm3303248123167764"><!-- --></a>
                <kbd>Commission Schedules</kbd>
              </p>
            </td>

            <td data-label="Tab Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d214175e52 ">
              <p id="insurance_add_commission_schedules_and_set_up_tabs_to_records__624154__uuid-4695b0dd-4c5c-df4d-8cf7-7317007d51bd_para-idm3303248123261836"><a name="insurance_add_commission_schedules_and_set_up_tabs_to_records__624154__uuid-4695b0dd-4c5c-df4d-8cf7-7317007d51bd_para-idm3303248123261836"><!-- --></a>
                <strong class="uicontrol">Insurance Commission Schedule Assignment</strong>
              </p>
              <p style="margin-bottom:0;">For the <strong class="uicontrol">Current Record Relationship Field in Assignment</strong> property, enter <kbd>ProducerId</kbd>. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d214175e40 ">
              <p style="margin-bottom:0;">Commission Schedule</p>
            </td>

            <td data-label="Tab Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d214175e46 ">
              <p style="margin-bottom:0;">
                <kbd>Set Up</kbd>
              </p>
            </td>

            <td data-label="Tab Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d214175e52 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Insurance Commission Schedule</strong>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

From the Setup menu on each page, select **Edit Page**.

Here's how configured components look.

Tab custom label:

![Custom Tab Label defined as Commission Schedules](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/comms_editpage_customtab.png)

Product page with the **Insurance Commission Schedule Assignment** component on the **Commission Schedules** tab:

![Commission Schedules tab with component property defined as Product2Id](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_editpage_commschedtab.png)

Producer page with the **Insurance Commission Schedule Assignment** component on the **Commission Schedules** tab:

![Commission Schedules tab with component property defined as ProducerId](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/producer_editpage_commschedtab.png)

Commission Schedule page with the **Insurance Commission Schedule** component on the **Set Up** tab:

![Component dropped into Set Up tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/comms_editpage_dragcomponent_setup.png)

## What's Next

- [Create Commission Calculations](https://help.salesforce.com/s/articleView?id=ind.insurance_t_create_commission_calculations_624226.htm&release=264.0.0&type=5 "Automate complex commission calculations with Decision Matrices, Expression Sets, and Integration Procedures. Your commission schedules either reference these calculations or specify flat amounts or fixed rates.")
- [Create Commission Schedules](https://help.salesforce.com/s/articleView?id=ind.insurance_t_create_commission_schedules_624454.htm&release=264.0.0&type=5 "Commission schedules define commission calculations and effective dates. You can create a bunch of commission schedules and have different ones in effect for different producers and insurance products, at different times.")
- [Assign Commission Schedules to Products](https://help.salesforce.com/s/articleView?id=ind.insurance_assign_commission_schedules_to_products_624588.htm&release=264.0.0&type=5 "Commission schedule assignments give you control over who gets commissions, how much, and for what. By viewing commission schedule assignments, producers gain insight into how much they're earning as they issue quotes and close deals.")
- [Assign Commission Schedules to Producers](https://help.salesforce.com/s/articleView?id=ind.insurance_assign_commission_schedules_to_producers_624715.htm&release=264.0.0&type=5 "Commission schedule assignments give you control over who gets commissions, how much, and for what. By viewing commission schedule assignments, producers gain insight into how much they're earning as they issue quotes and close deals.")