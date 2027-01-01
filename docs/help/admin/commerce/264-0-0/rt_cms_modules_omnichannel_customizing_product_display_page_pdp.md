---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71f5940466e23f62817c7b6a8568a5be757d63eed916ee40254237ac7814fa2b
title: "Omnichannel: Customizing Product Display Page (PDP)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_omnichannel_customizing_product_display_page_pdp.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_customizing_product_display_page_pdp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 380bd74b8e0e03601e71ee7f8d34c28cfe1d944d94c15f0fc07ec913d675a32a
description: Configure the Product Display Page (PDP) in the Point of Sale (POS) app to present products effectively and improve the buying process.
products:
  - Commerce
release: "264"
---
# Omnichannel: Customizing Product Display Page (PDP)

Configure the Product Display Page (PDP) in the Point of Sale (POS) app to present products effectively and improve the buying process.

- Modern POS App Build: 8.4.0 or later
- Platform Support: iPad and iPhone
- Offline Support: no

1. Turn on the Omni settings to configure the PDP layout. Otherwise, you can’t set the layout.
2. In CMS, go to **Layouts Pages > Layout Templates > PDP**
3. ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)
    
    Important Editing an existing cell will incorrectly render the Fulfillment Type widget. It's important to create a new and empty cell.
    
    Create or edit an existing layout.
4. Create a new empty cell by clicking **Insert Above** or **Insert Below** in the toolbar on the right.
5. Click into the new cell and on the right, go to PDP Components > Fulfillment type.
6. Select SET or PUBLISH NOW.

## PDP Default Fulfillment Type

Configure the default Product Display Page (PDP) fulfillment type PDP level.

If set with a value, the app uses that default type from the PDP if items are added to the cart. The app hides the fulfillment type component on the PDP and store associates won’t be able to select or change the fulfillment types on the PDP.

However, if no value is set, the app uses the store configuration level default type to add items from PDP. The app shows the fulfillment type component on PDP and the store associate can select or change the fulfillment types.![Configure the PDP fulfillment type settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_modules_fulfillment_type.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note If there is any PDP mapping applied to the app config, update all PDP layouts from the mapping.

## PDP Customization

Update the font type, font size, or alignment on the Product Display Page (PDP) in the Omnichannel settings of the Point of Sale (POS) app.

1. In CMS, go to **Layouts Pages > Layout Templates > PDP**
2. Edit the existing PDP layout which has the fulfillment type component configured.
3. In the toolbar on the right, go to **PDP Components > Fulfillment type**.
4. Select **Font Picker**.
5. Configure the **‌Font Family** and **Font Styles** settings and select **SET**.

## Fulfillment Type Picker

Select the type of picker that shows on the Product Display Page (PDP) in the Omnichannel settings of Point of Sale CMS.

If "Enable mixed cart mode" is toggled on, you can select the type of picker to be displayed on the PDP and cart. If two or three fulfillment types are enabled, you can select from Switch, Radio Button, or Dropdown. If three or more fulfillment types are enabled, then the fulfillment type picker on the app defaults to Dropdown.

![Select how the fulfillment type picker displays in the Product Display Page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_modules_omni_settings_fulfillment_type_picker.png)

## POS App Flow

Set the fulfillment type in the Point of Sale (POS) app.

The store associate can select the fulfillment type dropdown to change the selected fulfillment type. By default, the CMS's default fulfillment type values will be preselected on the PDP.

Based on the selection of the fulfillment type, the store associate will have to provide **Pickup** and **Fulfilllment From** details. For some fulfillment, these properties will be preselected and editable, which the store associate can decide to change before adding the item to the cart.

The table contains the possible states of **Pickup** and **Fulfillment From** attributes based on the selected fulfillment type:

  
| Selected Fulfillment Type | Pick up From | Fulfill From (Only if Fulfillment Picker is enabled in CMS) |
| --- | --- | --- |
| In-Store | N/A | N/A |
| Pickup Later | Current Store | Editable |
| Auto Route or Current Store | Editable | Editable |
| Ship to Home | N/A | Auto Route or Current Store |
| Ship to Home From Current Store | N/A | N/A |
| Pickup From Near-By Store | Explicitly select a store. | Editable |
| Try At Store | Explicitly select a store. | Editable |

### Update Pickup From Location

The store associate can update the pickup location for some selected fulfillment types by clicking **Pickup From**. The app will launch the store locator page and will let the store associate select any store.

### Update Fulfill From Location

The store associate can update the fulfillment location for some selected fulfillment types by clicking **Fulfill From**. The app will launch the dropdown with the option to select a fulfillment location, or auto-route the item.

The app opens the store locator page. The store associate chooses the store that has the item.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important If the "Enable only one pickup location per order" flag is turned on, the app shows error messages if a different pickup location is selected for each **Pickup Later**, **Try at Store** or **Pickup Nearby** items.

## Configure Product Stock Overview for Point of Sale App

The Stock Overview panel in the POS app shows a store associate how much of a product is available, by size or variant, at the current store and from other fulfillment options.

For each size or variant, the panel shows up to three columns:

- **In-Store**: the quantity available at the associate's current store.
- **Network**: the estimated shipping time (for example, _1 - 3 days_) if the item ships from another location in the fulfillment network.
- **Custom Made**: the estimated turnaround time to produce the item as a custom order, if the product supports custom orders. This column isn't based on inventory, so it always shows a value.

1. In CMS, go to **Apps | All**.
2. Edit an app config.
3. Go to **UI | Store Associate** and turn on **Stock Overview**.
4. Go to **Modules | In-Store Fulfillment** and turn on **Store Inventory**.
    
    If this toggle is off, the In-Store column shows a dot instead of a quantity, no matter how much stock the store actually has.
5. Go to **Modules | Settings** and turn on **Online Inventory**.
    
    If this toggle is off, the Network column shows a dot instead of a shipping estimate.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The Product Stock Overview widget is unrelated to [Find-In-Store](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_store_inv_price.htm&release=264.0.0&type=5 "The Point of Sale store inventory feed is used for the Find-In-Store feature. On the PDP, a user can opt to see if a product is available in a nearby store."), which lets a shopper check nearby store stock from the storefront product page.