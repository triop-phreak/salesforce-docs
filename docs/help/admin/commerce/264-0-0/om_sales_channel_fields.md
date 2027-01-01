---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84edf14e4620cdd5e58c94f6997c8842e90b79aa1c0e790aa378fd62625a9cb4
title: Sales Channel Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_sales_channel_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_sales_channel_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d72cd22abd51fe44ba1fc31b826bd02009d09f56093b0d9d9dbd73cfb150eeee
description: The Sales Channel object represents an order source, such as a web storefront, physical store, marketplace, or mobile app. If you use Salesforce B2C Commerce, we recommend creating a sales channel record for each site in your B2C Commerce implementation.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Sales Channel Fields

The Sales Channel object represents an order source, such as a web storefront, physical store, marketplace, or mobile app. If you use Salesforce B2C Commerce, we recommend creating a sales channel record for each site in your B2C Commerce implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Sales Channel object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27700e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27700e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27700e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27700e69 ">The description of the sales channel. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27700e66 ">External Channel Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27700e69 ">The external system identifier for the sales channel.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27700e66 ">Sales Channel Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27700e69 ">The name of the sales channel.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d27700e66 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27700e69 ">
              <p>The type of the sales channel. Each type corresponds to one type category. </p>
              <p>Possible
                values are:</p>
              <ul>
                <li>B2B</li>
                <li>B2C</li>
                <li>Other</li>
              </ul>
              <p style="margin-bottom:0;">You can customize the type values to represent your business processes, but the type
                category values are fixed because some order processing is based on those
                values.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")