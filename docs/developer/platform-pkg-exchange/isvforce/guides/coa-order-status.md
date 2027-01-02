---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 369fc9a26dc26382469fc6c975abfa23d58e5f179bb281195498bd11e644fa2f
title: Order Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-order-status.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-order-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e51e47a5752b2af311fc52f5a9a7aee5a953dc53817a38016ec19241fc2992b8
products:
  - AppExchange
---

# Order Status

After you create an order in the Channel Order App (COA), Salesforce assigns an order status to help you track progress, and if needed, resolve issues. Order status also determines the actions that you can perform on an order, like editing or cloning.

Here's how Salesforce assigns order status.

| Status      | Assigned When |
| ----------- | ------------- |
| Draft       | You save your order, but don't submit it to Salesforce. After you create, clone, or recall an order, its status is Draft by default. |
| Received    | Salesforce receives your order, but hasn't started processing it. You have 2 hours from the time Salesforce receives the order to recall it and edit products, license quantities, and pricing. |
| In Process  | Salesforce is reviewing and processing your order. |
| Activated   | Salesforce has processed your order and is ready to invoice you for revenue sharing. This status applies to: <ul><li>ISVforce orders with a future start date that don't provision licenses in a customer's org</li><li>Processed OEM orders with a future start date</li><li>All OEM and ISVforce cancellation and reduction orders</li></ul> |
| Provisioned | Salesforce has processed your order and is ready to invoice you for revenue sharing. |
| Error       | Salesforce encounters an issue that prevents us from processing your order. We return the order and ask you to fix the issue before resubmitting. |

Order status determines what you can do with the order. You can perform these order status actions.

| Order Status | Edit   | Recall | Delete | Submit | Clone  |
| :----------- | :----: | :----: | :----: | :----: | :----: |
| Draft        | **\*** |        | **\*** | **\*** | **\*** |
| Received     | **\*** | **\*** |        |        | **\*** |
| In Process   |        |        |        |        | **\*** |
| Activated    |        |        |        |        | **\*** |
| Provisioned  |        |        |        |        | **\*** |
| Error        |        |        |        |        | **\*** |
