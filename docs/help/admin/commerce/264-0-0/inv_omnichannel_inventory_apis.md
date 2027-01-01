---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8f96075001c39842026154d3539e17e120c399ce8a733c83810a01a2630ef3b
title: Omnichannel Inventory APIs for B2B and D2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_omnichannel_inventory_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4ced88db816eafa73a6fee0d6c9e69fa0a8cb629b58a090cbb0dfce4cf9b9d5
description: Get near real-time inventory availability, streamlined reservation processing, and location-based order fulfillment with Salesforce APIs and Omnichannel Inventory. Provide customers with accurate inventory information and efficient order management.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Omnichannel Inventory APIs for B2B and D2C Commerce

Get near real-time inventory availability, streamlined reservation processing, and location-based order fulfillment with Salesforce APIs and Omnichannel Inventory. Provide customers with accurate inventory information and efficient order management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.inv_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Two collections of APIs are available. Which API collection you use depends on your implementation details and your inventory use cases.

- Salesforce Commerce APIs—If you’re integrating with B2C Commerce, use these headless APIs to customize the inventory experience beyond the native integrations with B2C Commerce and Salesforce Order Management.
- Salesforce Connect REST APIs—If you’re integrating with a Salesforce Platform app, use these REST APIs for distributed order management functionality.

You can use your Salesforce credentials to access both API collections. If you’re using B2C Commerce, you can also use Account Manager with your B2C Commerce credentials to access the Omnichannel Inventory headless APIs.

This table lists endpoints that are used for specific use cases, regardless of your integration scenario.

 
| Endpoint | Description |
| --- | --- |
| Import Availability | The import API in the Salesforce Commerce API collection supports a much higher volume of records. Use this API whenever possible to import inventory data. |
| Import Location Graph | The API for importing a location graph is available only in the Connect REST API collection. Use this API to import a location graph and show group and location information in the Omnichannel Inventory app. |

#### See Also

- [Omnichannel Inventory Connect REST APIs](https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory_connect_rest_apis.htm&release=264.0.0&type=5 "Connect your inventory management process by connecting your Omnichannel Inventory service to Salesforce Platform apps. Use the Connect REST APIs to import and upload inventory files, access real-time inventory availability, and manage reservations.")
- [Omnichannel Inventory Headless API Endpoints](https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory_headless_apis.htm&release=264.0.0&type=5 "Connect your Omnichannel Inventory service to your storefront and order management systems using Salesforce Commerce API endpoints. Import and upload inventory files, retrieve inventory updates from your back-office system, provide real-time availability data, and manage reservations. Maintain accurate inventory levels and ensure product availability across multiple channels.")
- [Omnichannel Inventory Integrations](https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory_integrations.htm&release=264.0.0&type=5 "Connect Omnichannel Inventory with B2C Commerce, B2B Commerce, Salesforce Order Management, and your back-office systems to optimize fulfillment across your network of stores and distribution centers.")