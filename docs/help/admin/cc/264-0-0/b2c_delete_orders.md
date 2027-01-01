---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e60c5da37cf8f577b4b8508f9f67218b2b6bc325d0dc97be6c14bba1ecbf7d9d
title: Delete Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_delete_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_delete_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b30a317d22396d59fe06a81b1895d2250ce5df5b064026b297a0b1a73025de75
description: You can delete a B2C Commerce order that has an order status of Created, Canceled, Replaced, or Failed, or that has an export status of Exported, and that has no associated replacement order. Deleting an order doesn't delete the data stored in Salesforce Order Management or in any external order management system.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Delete Orders

You can delete a B2C Commerce order that has an order status of Created, Canceled, Replaced, or Failed, or that has an export status of Exported, and that has no associated replacement order. Deleting an order doesn't delete the data stored in Salesforce Order Management or in any external order management system.

Deleting an order is useful when removing a customer's personally identifiable information.

To remove personal data, create a Business Manager extension that anonymizes attribute values.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** **Ordering** | **Orders.**.
2. Locate the order you want to delete.
    - Use the search function.
    - To view a list of all orders, click **Find**.
3. Select the order.
4. Select the checkboxes of the orders you want to delete. You can also delete an order on its details page. If no orders are available to delete, the delete button does not appear.
5. Click **Delete**.
    
    B2C Commerce logs deleted order status and value changes sent for billing in the Order Journal table. This journal is anonymous and contains no personal data. To extract this order information, create an Order Journal.