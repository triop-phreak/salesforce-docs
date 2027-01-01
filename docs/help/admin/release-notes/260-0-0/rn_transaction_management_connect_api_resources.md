---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24318a5e29377347a6e87abe6bd479ddc59bf43f34a5374da1eb35648d198abe
title: New Connect REST API in Transaction Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_transaction_management_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_connect_api_resources.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84e965d289d2162e6a6cd37132d5cd29739d48e14c9632cd03d12f480691e193
description: Enable troubleshooting and improve the reliability of transaction processing.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Connect REST API in Transaction Management

Enable troubleshooting and improve the reliability of transaction processing.

Retrieve the asynchronous errors that occur during a sales transaction request

Make a GET request to the `/revenue/transaction-management/sales-transactions/actions/place/trackerId/errors` resource.

New response body: Place Sales Transaction Async Error

Create an amendment that trades a quantity of one product for another

Make a POST request to the `/revenue/transaction-management/assets/actions/swap` resource.

New request body: Initiate Swap Input

New response body: Initiate Swap Response

Create an amendment that moves a lower-tier product to a higher-tier product

Make a POST request to the `/revenue/transaction-management/assets/actions/upgrade` resource.

New request body: Initiate Upgrade Input

New response body: Initiate Upgrade Response

Create an amendment that moves a higher-tier product to a lower-tier product

Make a POST request to the `/revenue/transaction-management/assets/actions/downgrade` resource.

New request body: Initiate Downgrade Input

New response body: Initiate Downgrade Response

#### See Also

- [_Revenue Cloud Developer Guide_: Transaction Management Business APIs](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/qoc_business_apis.htm)