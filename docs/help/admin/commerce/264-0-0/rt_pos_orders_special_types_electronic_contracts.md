---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e69b274695f0f4b909bad798bc9db69fc02c06f6319701ce05b8a5a8cbc2dd34
title: Enable Electronic Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_special_types_electronic_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_electronic_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38fa24cd21153fb5dac44c90c658c16472560dbcea33ea49fbdaddab78048834
description: The POS app provides an option to ask customers to sign an electronic contract within the app when they place a layaway order or add finance as a tender. Once the contract is signed, the app generates the PDF of those documents which can be printed from the app.
products:
  - Commerce
release: "264"
---
# Enable Electronic Contracts

The POS app provides an option to ask customers to sign an electronic contract within the app when they place a layaway order or add finance as a tender. Once the contract is signed, the app generates the PDF of those documents which can be printed from the app.

- Modern POS App Build: 5.10.1 or above; 9.4.1 or above for multi-finance tenders
- Platform Support: iPad
- Offline Support: No

## Configure a Contract Layout

1. Create a contract [layout](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_manage_process.htm&release=264.0.0&type=5 "Learn how to create and publish layouts using the Point of Sale Layout Editor, including starting from a blank layout or a template, and managing live versions, drafts, and scheduling. Discover how to edit, save, publish, and restore layouts, ensuring your content is always up-to-date and tailored to your needs.").
2. In CMS, go to **Apps** | **Store**.
3. Edit your selected app config.
4. Go to **UI** | **UI options** | **Electronic contract layouts**. ![The CMS contract layout dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_electronic_contracts_config.png)
5. Select the contract layout you've created.
6. Set and save your changes.

The [tags](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_print.htm&release=264.0.0&type=5 "Print tags are placeholder strings that dynamically display data in Point of Sale layouts. Add print tags to native or HTML text overlays to display information such as order totals, customer names, or store details. You can also use print tags in certain app-level settings.") supported in these contract layouts are limited to these:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77459e155">Tag</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77459e158">Description </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d77459e155 d77459e158 ">Layaway </td>

            </tr>
            <tr class="">
              <td data-label="Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e155 ">:ps_order_id</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e158 ">Current order ID</td>

            </tr>
            <tr class="">
              <td data-label="Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e155 ">:ps_order_total</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e158 ">Current order total</td>

            </tr>
            <tr class="">
              <td data-label="Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e155 ">:ps_order_customer_id</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e158 ">Order customer ID</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d77459e155 d77459e158 ">Finance </td>

            </tr>
            <tr class="">
              <td data-label="Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e155 ">:ps_order_id</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e158 ">Current order ID</td>

            </tr>
            <tr class="">
              <td data-label="Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e155 ">:ps_order_finance_tender_code</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e158 ">Finance tender code</td>

            </tr>
            <tr class="">
              <td data-label="Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e155 ">:ps_order_finance_tender_desc</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e158 ">Finance tender description</td>

            </tr>
            <tr class="">
              <td data-label="Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e155 ">:ps_order_finance_terms</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77459e158 ">Finance terms </td>

            </tr>
          </tbody>
        </table>

## POS Behavior

### Single Finance Tendering

When an associate chooses to apply the layaway option on the order, the app will present the contract when the order is being placed.

![The POS app shows an order with the layaway option selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_electronic_contracts_pos_1.png)![The POS app shows the details of a contract.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_electronic_contracts_pos_2.png)

Once the customer signs it, the app will show the print preview of the signed document.

![The POS app shows a contract with customer signature.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_electronic_contracts_pos_3.png)![The POS app shows a contract ready for printing.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_electronic_contracts_pos_4.png)

Store associates can print the document and then submit the order.

![The POS app shows options for sharing the contract PDF.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_electronic_contracts_pos_5.png)

### Multiple Finance Tendering

The POS app supports multiple finance tenders in app build 9.4.1 or greater. This can be configured in CMS by enabling the flag, Multiple Finance Tenders Supported in Orders (**Store Management** | **Store Settings** | **Payment** | **Advanced**).

![The CMS shows the option to enable multiple finance tenders.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_electronic_contracts_multi_setting.png)

On the POS app, after entering the finance tendering details, each finance contract will be displayed immediately after the tender is applied.

![The POS app shows a dialog for adding finance.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_electronic_contracts_pos_6.png)![The POS app shows a customer signature being collected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_electronic_contracts_pos_7.png)

Once the signature has been submitted, users will have the choice to either "Accept" or "Decline" the contract. Opting to "Accept" will result in the tender being added to the outstanding balance, whereas choosing "Decline" will exclude it. After it has been accepted, an automatic screenshot will be captured and saved on the device.

![The POS app shows the screen offering a customer the option to accept or decline an agreement.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_electronic_contracts_pos_8.png)

All digitally signed contracts will be sent to the merchant's SFTP server via Salesforce Backend. The transaction information will also be recorded in the [TLogs](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_export_tlog.htm&language=en_US).

## Known Issues and Restrictions

Multi-finance tendering is not supported for A4 printing.