---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32ad09fb6e0bc486e2f6308c4ddffa2df04594b688b78b4d2c837f27830e415a
title: Edit an Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-edit-order.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-edit-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47fec067e97cc8a51b1b94e4f0ef1c4bb1d5e432a51d564bbdc90858cdc878cf
products:
  - AppExchange
---

# Edit an Order

You can edit the product, quantity, and pricing details of an order within 2 hours of submitting it to Salesforce. After 2 hours, the order is processed and can’t be edited. To change customer details or order type, you must recall the order and create a new one.

## Before You Begin

| User Permissions Needed |                                          |
| ----------------------- | ---------------------------------------- |
| To edit orders:         | COA User<br><br>OR<br><br>COA Admin User |

## Steps

1.  Log in to the org where the COA is installed.

2.  Open the App Launcher, and click **Partner Order**.

3.  On the Service Orders tab, find the order you want to edit.

    If you can’t find the order, verify that you selected the correct list view.

4.  Click (![The dropdown list icon](https://developer.salesforce.com/docs/media/coa_dropdown_icon.png)) and select **Edit**.

5.  Update the order’s products, quantities, and pricing details, and then click **Resubmit**.
