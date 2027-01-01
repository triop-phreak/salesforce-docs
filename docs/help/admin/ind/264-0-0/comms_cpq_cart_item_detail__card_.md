---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf75bdc2cc6b910dfef0b4ec55778d9b1f2ec002cec2da7ff05b176dfa87144f
title: cpq-cart-item-detail (card)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_cart_item_detail__card_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_detail__card_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb0cb58a3b6054c90a9e5817e7d4b1c46e82a83d00239607e8490f7e1e271231
description: The cpq-cart-item-detail card renders the information in the Line Item Details dialog box. Each card contains the information for one product, or line item, in the cart. Use the line item details to modify the attributes of any item inline.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-cart-item-detail (card)

The cpq-cart-item-detail card renders the information in the **Line Item Details** dialog box. Each card contains the information for one product, or line item, in the cart. Use the line item details to modify the attributes of any item inline.

**Title**

Line Item Detail

**Filter**

None

**Card Session Variables**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d376013e60">
            <p style="margin-bottom:0;">Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d376013e66">
            <p style="margin-bottom:0;">Value</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d376013e60 ">
            <p style="margin-bottom:0;">Name</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d376013e66 ">
            <p style="margin-bottom:0;">['PricebookEntry']['Product2']['Name']</p>
          </td>

        </tr>
      </tbody>
    </table>

**Data Source**

None

**States**

Active

**Template**

cpq-product-cart-item (template)

**Actions**

None

**Flyout**

None

**Conditions**

None

**Use**

cpq-cart-item-detail (layout)

**Image**

![The line item details for the Subscription Service product include two attributes: Service ID and Internet Speed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_lineitemdetails_card.jpg)