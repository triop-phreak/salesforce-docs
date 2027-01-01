---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eae9fb0ccec7ca7c75504d60ed62137f515df2a1a5dc7549bbf2355027c050c
title: Shipping Methods Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_shipping_methods_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_shipping_methods_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8fcb031830d2964f48158c8d2eb09d3e2672c82f992b65f2a88636239a364fc
description: Create different types of shipping methods for orders and transitions in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Shipping Methods Management

Create different types of shipping methods for orders and transitions in Point of Sale CMS.

With the Shipping Methods feature, you can configure shipping methods such as Overnight, Ground, 2-Day, White Glove, Old Unit Removal, and Mattress Removal. This also supports service add-ons with delivery orders, that is, furniture.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Access to this feature can be restricted by the "SETTINGS" permission, read [CMS User Management](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_user_management.htm&release=264.0.0&type=5 "Customize users in CMS to control access to reports, configurations, and other features within a company.")

1. In CMS, go to **Advanced > Shipping Methods**.
2. Select **CREATE** to create a new one or select **EDIT** for an existing shipping method.
3. Refer to the Configurable Fields table for details on each field.
4. Select **SAVE** after you've made your changes.

**Configurable Fields**

 
|   |   |
| --- | --- |
| Field Name | Description |
| Method ID\* | This field identifies the method. |
| Channel\* (In-store / web,) | Select the channel where this shipping method will be available. |
| Name\* | Enter a name for the shipping method which will be displayed in the app. The Method Name needs to match the client's downstream system, that is, OMS. |
| Description\* | Enter the details of the current shipping method. |
| Carrier | Enter a value for the carrier that fulfills shipments using this shipment method. |
| Service Level | Enter the shipping service level for this shipping method. |
| Shipping Price\* | Enter the shipping price for this shipping method. |
| App Display Sort Order\* | Enter a numeric value to adjust the sort order for this shipping method in the app. Higher numbers appear before the lower number values. |
| Default Method | Enable to make this method the default method. |

## Additional Shipping Methods Information

Read more information about external integrations and troubleshooting shipping methods in Point of Sale CMS.

If there’s an external integration, Point of Sale goes to, for example Salesforce Commerce Cloud (Demandware), to retrieve the shipping methods via an API call. If a sales associate is on the app, the API call happens during runtime. In this instance, there’s no configuration needed in the CMS. However, for all other instances, this is to be manually configured in the CMS as noted in [Shipping Methods Management](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_shipping_methods_management.htm&release=264.0.0&type=5 "Create different types of shipping methods for orders and transitions in Point of Sale CMS.")

### Troubleshooting

Sometimes in the POS app, you can receive an error message that says “One or more items in the cart cannot be shipped to the selected shipping address.”

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important If you see this error, make sure you have configured a shipping method for online fulfillment by setting the Channel type as "WEB."