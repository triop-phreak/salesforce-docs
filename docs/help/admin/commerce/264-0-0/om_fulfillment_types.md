---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d0c0a1619c33fdc5983c5c6ae15383638500d6ada719b377d56bce04c6dc0ab
title: Fulfillment Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_fulfillment_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0186114bc259411b8dbc75522774133b471a3139bf6127594973866a26edf931
description: Order Management provides three fulfillment categories and six fulfillment types. Each category is associated with one or more types. You can’t change the categories, but you can customize the list of types as long as you associate each category with at least one type.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Fulfillment Types

Order Management provides three fulfillment categories and six fulfillment types. Each category is associated with one or more types. You can’t change the categories, but you can customize the list of types as long as you associate each category with at least one type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To customize fulfillment types, edit the picklist values for the Type field on the Fulfillment Order object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25624e58">Fulfillment Category</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25624e61">Default Fulfillment Types</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Fulfillment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d25624e58 ">Physical</td>

          <td data-label="Default Fulfillment Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d25624e61 ">
            <ul>
              <li>Warehouse</li>

              <li>Retail Store</li>

              <li>In Store Pickup</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Fulfillment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d25624e58 ">Drop Ship</td>

          <td data-label="Default Fulfillment Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d25624e61 ">
            <ul>
              <li>Supplier</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Fulfillment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d25624e58 ">Digital</td>

          <td data-label="Default Fulfillment Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d25624e61 ">
            <ul>
              <li>Download</li>

              <li>Email</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>