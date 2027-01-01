---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbe11970c58cf3777e9322f69aa0dbddc211cfa62f74984d2ed4dcd694cea7e3
title: Order Summary Routing Schedule Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_summary_routing_schedule_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_summary_routing_schedule_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db66f5e3730e47e206fcae946f22de40b30f7492bfcdebb8ca567849fdce427e
description: The Order Summary Routing Schedule object represents an attempt to route an order summary to one or more inventory locations for fulfillment. You can use it to schedule future attempts and to record completed attempts.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Summary Routing Schedule Fields

The Order Summary Routing Schedule object represents an attempt to route an order summary to one or more inventory locations for fulfillment. You can use it to schedule future attempts and to record completed attempts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Order Summary Routing Schedule object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19038e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19038e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e66 ">Created By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e69 ">The user who created the order summary routing schedule record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e66 ">Created Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e69 ">The date when the order summary routing schedule record was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e66 ">Last Modified By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e69 ">The user who last changed the order summary routing schedule record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e66 ">Last Modified Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e69 ">The date when the order summary routing schedule record was last changed.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e66 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e69 ">The name of the order summary routing schedule.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e66 ">Order Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e69 ">The order summary associated with the order summary routing schedule.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e66 ">Owner Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e69 ">The user who owns the order summary routing schedule.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e66 ">Reason</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e69 ">The reason for the routing attempt.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e66 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19038e69 ">
              <p>Indicates whether the routing attempt has already run or is scheduled to
                run.</p>
              <div>
                <p>Possible values are:</p>
                <ul>
                  <li>Abandoned</li>
                  <li>Completed</li>
                  <li>Scheduled</li>
                </ul>
              </div>
              <p style="margin-bottom:0;">If the status is Abandoned or Completed, you can’t change this
                value.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")