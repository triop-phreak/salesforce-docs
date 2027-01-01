---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69ed793103991210b678aeb3320ea682dcf9aed1ec6965ec037e420b4b6c67ce
title: Delete Customers from Customer Lists in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_deleting_customers_from_customer_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_deleting_customers_from_customer_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ce675c801afc0b22666720b4e6643389f85e1667b901bab345417c2f1b5ba27
description: Delete customers from a customer list as necessary.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Delete Customers from Customer Lists in B2C Commerce

Delete customers from a customer list as necessary.

To manage customer lists, you must have permission to access **Administration** | **Sites** | **Customer Lists**.

To delete customers from a customer list.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Sites** | **Customer Lists**.
2. On the Customer Lists page, in the `Customers` column, make sure that there are no customers assigned to the list. If there are customers in the list, do the following:
    1. Click the customer list name.
    2. On the Customer List page Customers tab, click **Find** to find all customers.
    3. Click **Delete All** and click **OK** when prompted.
    4. On the Batch Processes page, click **Refresh** until the `Deleting Customers` process shows `Success` in the Status column.
3. On the Customer Lists page, check that the number of customers is correct.