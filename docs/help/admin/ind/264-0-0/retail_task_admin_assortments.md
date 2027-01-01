---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55ae504b3fba859cd9bcc8667795c7be60889dac799085a777fe9d8866d886a5
title: Create an Advanced Product Assortment (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_assortments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_assortments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e848c5b45b5b58798da4783f577dc9d61b19d3631721210b238a1a2670db6b3
description: An assortment is a group of products eligible for sale at a store, store group, or account. An assortment can have products from various product categories and defines product distribution over regions or customers.
products:
  - Consumer Goods
release: "264"
---
# Create an Advanced Product Assortment (Enhanced Model)

An assortment is a group of products eligible for sale at a store, store group, or account. An assortment can have products from various product categories and defines product distribution over regions or customers.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23263e74">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e74 ">To create an assortment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e74 ">CGCloud Sales User OR CGCloud Retail Sales User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Assortments**, and then click **New**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23263e127">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23263e130">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d23263e127 d23263e130 ">
                  <strong>Identification</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e127 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e130 ">Name of the product assortment.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e127 ">Obligatory</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e130 ">
                  <p>Indicates if a product assortment is closed. Products that are part of an
                    assortment can be included in an order. This setting is relevant only for
                    Assortment List record type. </p>
                  <p style="margin-bottom:0;">Products that aren’t added in an assortment can
                    also be added to an order. To add such products to an order, use an order item
                    template that has the Closed Listing option selected. The order item template
                    must be related to the order template.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e127 ">Product Assortment Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e130 ">Product assortment template used for creating the product
                  assortment.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e127 ">Valid From</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e130 ">Start date of the validity period of a product assortment.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e127 ">Valid Thru</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e130 ">End date of the validity period of a product assortment.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d23263e127 d23263e130 ">
                  <strong>Description</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e127 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23263e130 ">Description of a customer template in the languages configured for the
                  sales org.</td>

              </tr>
            </tbody>
          </table>
    
    When operating with high volumes of data, use Data Loader to quickly import the list of stores and products and associate them to assortments.
3. Save your changes.

#### See Also

- [About Data Loader](https://help.salesforce.com/s/articleView?id=xcloud.data_loader_about.htm&type=5&language=en_US)