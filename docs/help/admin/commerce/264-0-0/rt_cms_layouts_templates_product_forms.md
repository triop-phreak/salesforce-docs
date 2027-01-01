---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a288e1c3ed2f06fab0e94b61d29e78b4df665cdd6fc80dda96ddb055746e36e9
title: Set Up Product Forms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_templates_product_forms.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_product_forms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af43d6f13cc91ffe5696b8fcf1459e3b0785a79137f8056d3243bcf0e9b8dec1
description: The Point of Sale product forms are designed to link forms with specific products in the POS app, allowing merchants to obtain product-specific details before a sale. Additionally, these forms can be applied to add-on products like insurance and protection plans.
products:
  - Commerce
release: "264"
---
# Set Up Product Forms

The Point of Sale product forms are designed to link forms with specific products in the POS app, allowing merchants to obtain product-specific details before a sale. Additionally, these forms can be applied to add-on products like insurance and protection plans.

- Modern POS App Build: 9.5.1 or greater
- Platform Support: iPad & iPhone
- Offline Support: 9.6.1 or greater

## Enable Omnichannel

To ensure proper functionality, enable these setting for this feature to work.

1. In CMS, go to **Store Management** | **Store Settings** | **Store Fulfillment**.
2. Under Omni Settings, click on the pencil icon to open the modal.
3. Turn on the flag, "Enable omni fulfillment options V2".
4. Set and save your changes.

## Create a Product Form

These steps outline how to create and customize product forms.

1. In the CMS, navigate to **Layouts** | **Layout Templates** | **Product Forms**.
2. Click "Add From Template" to use a preconfigured form, or select "Add Blank Layout" to create a new one from scratch.
3. Customize the form by configuring the required fields, including input validation (e.g., regex), field types (e.g., dropdowns, text inputs, checkboxes), and pre-populated metadata. See [Layouts - Cell Configuration](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_manage_cell_config.htm&release=264.0.0&type=5 "Learn about the different ways that cells can be configured in Point of Sale layouts with content and interactive behavior.") for more details.
    
    For any Form Element type, the value under "Field" will display as a header on the Product Form when viewing it via Order History screen. It is recommended to match the "Field" value with the "Placeholder Text" value or, at the very least, format it for user display.
    
    For a Form Element type of Dropdown List, it is recommended to match the "Key" values to the "Display Name" values.
4. (Optional) You can make specific fields mandatory, ensuring they must be filled out before the checkout process by disabling "Is Optional".
5. Save your changes and publish the form.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)
    
    Note In Step #3, each field creates a "key" in the Key-Value pair used in reporting.

## Configure Product Form Mapping

These steps outline how to display the product form when adding specified products to the cart.

1. In the CMS, go to **Store Management** | **Store Settings** | **Product**.
2. Under the Product section, click the pencil icon next to Product Form Mapping.
3. A modal will appear, allowing you to set up rule mappings. For instance, you can select a product attribute like "Size" and specify its possible values, such as "S" for small and "M" for medium.
4. Choose a product form to associate with this rule. This rule means that when a customer adds a product with a size attribute of "S" (small) to their cart, they will be required to fill out the associated product form before proceeding to checkout.
5. You can configure multiple rules in this modal. Keep in mind that the order of the rules matters, as the first one in the list will be validated first. For example, if a product with a size attribute of "small," is added to the cart it will trigger the form. However, if the product's size is "large," it will follow the second rule on the list. It should be noted that not all mappings need to be met simultaneously to trigger the form.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)
    
    Note Only one form is displayed for each product. If a product matches multiple rules, the first matching rule will be applied. All fields, regardless of amount, will be presented on the POS app as a single scrollable page.

## Test a Product Form

1. Launch the POS app and add a product to the cart. If the product matches the configured mappings, a form button icon will appear below the product. A red icon indicates that the form has not been filled out.
    
    ![A cart screen highlighting the icon for an unfilled form.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_templates_product_forms_button.png)
2. To have individual forms for products with the same ID, you can enable the CMS Store Setting, "Treat Each Item As Separate Line Item" (**CMS** | **Store Management** | **Store Settings** | **OMS** | **Advanced**). When enabled, if you have a product with a quantity of two, you'll be prompted to complete two separate forms.
    
    Conversely, with this setting disabled, you'll only need to fill out one form.
3. Before proceeding to checkout, the user must complete the form. Note that even if none of the fields are marked as mandatory (optional), the form must be viewed at least once to bypass the validation.
    
    Fields can be entered using a terminal. See [Capture Customer Information From Payment Terminal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_caputre_cust_info_pay_term.htm&release=264.0.0&type=5 "Allow customers to directly enter information, such as email addresses, on Adyen and Verifone terminals, streamlining data collection. Reduce the need for store associates to verbally collect information. Configure custom layouts in Point of Sale CMS and designate text input or checkbox fields for terminal input to tailor the data collection process.") for more information.
4. To access the form, simply tap on the icon, and it will pop up for you to fill out. You can revisit the form to edit your answers by tapping the icon again.
5. When the form is complete (indicated by it turning black), you can proceed with the checkout.
6. You can view the form answers by going to the Order History screen and clicking the form button icon.

## Receipt Printing

The form fields and answers can be printed on receipts using [receipt products tags](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_receipt.htm&release=264.0.0&type=5 "Understand the print and email tags for the products component of Point of Sale receipts and see the templates they are included in."):

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77028e321">Receipt Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77028e324">PS Tag</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Receipt Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77028e321 ">Print Receipts</td>

              <td data-label="PS Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d77028e324 ">:ps_p_form</td>

            </tr>
            <tr class="">
              <td data-label="Receipt Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77028e321 ">E-Receipts</td>

              <td data-label="PS Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d77028e324 ">
                <p>{ProductFormAttributes}
                </p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Only applicable on the Order Print Receipt and Transaction Print Receipt templates</div>
                  </div>
                </div>
              </td>

            </tr>
          </tbody>
        </table>

## Reporting

The form fields and answers will be passed in the Order SPI, TLogs, and XML as Key-Value pairs under the attribute, FormAttributes.

```
FormAttributes="[{"key":"ps_phone","value":"Phone"},{"key":"Name","value":"diana"},{"key":"Email","value":"diana@ gmail.com"},{"key":"Phone","value":"6174120987"}]"
```

For passing forms to a custom connector (NetSuite, SFOM, etc.) please reach out to your Customer Success Manager for more information.

## Known Issues & Restrictions

Product form layouts do not support dot notation for field values (e.g., example.example). Please consider using underscores instead (e.g., example\_example).