---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a35caf2294f7b80b7b363981b37aaab30c86bc918eabbea2c8b8bcab6575fb8
title: Contract Line Item Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_contracts_line_item_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_contracts_line_item_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 178092dc2af0f01a00d370232b654c6243bd44571edc7083d525894d7722cfc8
description: Contract line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.
products:
  - Service Cloud
release: "264"
---
# Contract Line Item Fields

Contract line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199417e57">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199417e60">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Asset Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">
              <p>
                <span id="service_contracts_line_item_fields__AssetNameDesc"><a name="service_contracts_line_item_fields__AssetNameDesc"><!-- --></a>The asset associated with the contract line item. The
                  asset can’t be updated if the line item is associated with any maintenance asset
                  records.</span>
              </p>
              <p style="margin-bottom:0;">
                <span id="service_contracts_line_item_fields__ProductVsAssetDesc"><a name="service_contracts_line_item_fields__ProductVsAssetDesc"><!-- --></a>Products represent the items your
                  company sells (for example, a laptop case), whereas assets represent the specific
                  products your customers have purchased (the laptop case purchased by
                  John).</span>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Created By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">User who created the contract line item. (Read only)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Created Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">The date the contract line item was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Description</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">Description of the contract line item. Up to 32 KB of data is allowed in this
              field. Only the first 255 characters display in reports. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Discount</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">Discount you apply to the contact line item. You can enter a number with or
              without the percent symbol and you can use up to two decimal places.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">End Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">
              <p>
                <span id="service_contracts_line_item_fields__EndDateDesc"><a name="service_contracts_line_item_fields__EndDateDesc"><!-- --></a>The last day the contract line item is in effect.
                </span>
              </p>
              <p style="margin-bottom:0;">This field is blank unless you set up an Apex trigger or quick action to
                populate it.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Last Modified By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">User who most recently changed the contract line item. (Read only)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Line Item Number</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">
              <span id="service_contracts_line_item_fields__LineItemNumberDesc"><a name="service_contracts_line_item_fields__LineItemNumberDesc"><!-- --></a>Auto-generated number that identifies the contract
                line item. (Read only)</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">List Price</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">Price of the contract line item (product) within the price book including
              currency. (Read only) </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Location</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">The location where service is performed.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Parent Contract Line Item</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">The contract line item’s parent line item, if it has one. View, create, and
              delete a contract line item’s child line items in the Child Contract Line Items
              related list.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Product</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">The name of the contract line item (product) as listed in the price book.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Quantity</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">
              <p>
                <span id="service_contracts_line_item_fields__QuantityDesc"><a name="service_contracts_line_item_fields__QuantityDesc"><!-- --></a>Number of units of the contract line item (product)
                  included in the service contract.</span>
              </p>
              <p style="margin-bottom:0;">The value must be 1 or greater.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Root Contract Line Item</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">The top-level contract line item in a contract line item hierarchy. Depending on
              where a line item lies in the hierarchy, the root can be the line’s parent. (Read
              only)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Sales Price</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">
              <p>Price to use for the contract line item. </p>
              <p style="margin-bottom:0;">By default, the Sales Price for a
                contract line item (product) added to an opportunity or quote is the line
                item’s List Price from the price book. However, you can update
                it.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Service Contract</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">The service contract associated with the contract line item.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Start Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">
              <p>
                <span id="service_contracts_line_item_fields__StartDateDesc"><a name="service_contracts_line_item_fields__StartDateDesc"><!-- --></a>Start date of the contract line item.</span>
              </p>
              <p style="margin-bottom:0;">This field is
                blank unless you set up an Apex trigger or quick action to populate it.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Status</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">
              <p>
                <span id="service_contracts_line_item_fields__StatusDesc"><a name="service_contracts_line_item_fields__StatusDesc"><!-- --></a>The status of the contract line item.</span>
              </p>
              <p>Status is
                determined by your organization’s current system date and the contract line
                item’s <samp class="parmname">Start Date</samp> and <samp class="parmname">End Date</samp>.
                The status is: </p>
              <ul>
                <li>Active if the system date is equal to or later than the <samp class="parmname">Start
                    Date</samp> and equal to or earlier than the <samp class="parmname">End
                    Date</samp>.</li>

                <li>Expired if the system date is later than the <samp class="parmname">End
                    Date</samp>.</li>

                <li>Inactive if the system date is earlier than the <samp class="parmname">Start
                    Date</samp>.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Status Icon</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">
              <p>Represents the contract line item’s status with one of the following icons:</p>
              <ul>
                <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/entitlements/active_entitlement_status.png" alt="Active status icon"></span>
                  Active</li>
                <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/entitlements/expired_entitlement_status.png" alt="Expired status icon"></span>
                  Expired</li>
                <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/entitlements/inactive_entitlement_status.png" alt="Inactive status icon"></span>
                  Inactive</li>
              </ul>
              <p style="margin-bottom:0;">This field isn’t available in Lightning Experience.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Subtotal</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">The contract line item’s sales price multiplied by the quantity.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e57 ">
              <samp class="parmname">Total Price</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199417e60 ">The contract line item’s sales price multiplied by the quantity minus the
              discount.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Service Contract Fields](https://help.salesforce.com/s/articleView?id=service.service_contracts_fields.htm&release=264.0.0&type=5 "Service contracts have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")
- [Guidelines for Working with Contract Line Items](https://help.salesforce.com/s/articleView?id=service.service_contracts_line_item_creating.htm&release=264.0.0&type=5 "Contract line items are products covered by a service contract. Learn how to perform basic actions on contract line items.")