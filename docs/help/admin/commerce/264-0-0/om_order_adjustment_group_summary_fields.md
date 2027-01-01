---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 503767138baec65f3aa792b89d00e508b7e4b6bbfc47f16a070a0f5886cd674a
title: Order Adjustment Group Summary Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_adjustment_group_summary_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_adjustment_group_summary_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36c55857110ad647d6954ddfc75cb90f5eee5d2ce98520773edbe4141159458e
description: The Order Adjustment Group Summary object defines a related set of price adjustments on order product summaries belonging to one order summary.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Adjustment Group Summary Fields

The Order Adjustment Group Summary object defines a related set of price adjustments on order product summaries belonging to one order summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Order Adjustment Group Summary object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17791e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17791e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e66 ">Adjustment Cause</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e69 ">Identifies the promotions applied.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e69 ">The description of the order adjustment group summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e66 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e69 ">The name of the order adjustment group summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e66 ">Order Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e69 ">The order summary associated with this order adjustment group summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e66 ">Original Order Adjustment Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e69 ">The original order adjustment group associated with this order adjustment group
              summary. For unmanaged orders, this field is blank.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e66 ">Pretax Total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e69 ">The total, not including tax, of the order product adjustment line item summaries
              associated with this order adjustment group summary.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e66 ">Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e69 ">The tax on the pretax total.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e66 ">Total with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e69 ">
              <p>The total, including tax, of the order product adjustment line item summaries
                associated with this order adjustment group summary.</p>
              <p style="margin-bottom:0;">Total with Tax = Pretax Total +
                Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e66 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17791e69 ">
              <p>The type of the order adjustment group summary.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Header—Represents an order-level adjustment with an order product adjustment line item
                  summary for one or more order product summaries on the order summary.</li>
                <li>Split Line—Represents any other related set of order item adjustment line
                  summaries.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")