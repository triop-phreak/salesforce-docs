---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04a845cfef2f8eeb57453cc335f43c2582cb4437e3ca2cdf0fd8ec63d3c9cd81
title: Exchanges with RMA Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_exchanges_rma_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_exchanges_rma_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c2779ce8eb06c0040f4d673f2ddbee0b702255c61091bc9f1b8668c81a15f52
description: After you have installed and configured either an Order Management, B2B Commerce, or D2C Commerce org, configure Exchanges with RMA Returns.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Exchanges with RMA Setup

After you have installed and configured either an Order Management, B2B Commerce, or D2C Commerce org, configure Exchanges with RMA Returns.

To set up Exchanges with RMA, complete these steps in order.

1. [Set Up Prerequisites for Exchanges RMA](https://help.salesforce.com/s/articleView?id=commerce.om_complete_prereq_exchanges_rma.htm&release=264.0.0&type=5 "There are a few prerequisites necessary before you can set up Exchanges with RMA for your org.")
2. [Activate the Exchanges with RMA Flow Template](https://help.salesforce.com/s/articleView?id=commerce.om_activate_exchanges_rma_flow.htm&release=264.0.0&type=5 "The Exchanges RMA flow lets a customer service representative create even, uneven, and post-fulfillment exchanges. To use the flow, copy and activate the flow template, and then clone or customize the flow as needed.")
3. [Configure Flow for Exchanges with RMA](https://help.salesforce.com/s/articleView?id=commerce.om_exchanges_rma_flow_ensure_funds_refunds.htm&release=264.0.0&type=5 "Exchanges with RMA support both EnsureFunds and EnsureRefunds. These variables must be configured properly in your org.")
4. [Add the Exchanges with RMA Flow to an Object Page](https://help.salesforce.com/s/articleView?id=commerce.om_add_exchanges_rma_flow_object_page.htm&release=264.0.0&type=5 "Give customer service representatives easy access to the Exchanges RMA flow by adding it to the Actions & Recommendations component on a Lightning page for an object. Because all orders are associated with an order summary, add the flow to the Actions and Recommendations component on the order summary page.")
5. [Add Country and State Picklists](https://help.salesforce.com/s/articleView?id=commerce.om_add_country_state_picklists_oobo.htm&release=264.0.0&type=5 "To let customer service representatives (CSR) select state and country codes for an address from a dropdown menu, enable state and country picklists. If you don’t enable picklists, the CSR must enter the state and country code into the address, which can introduce errors.")
6. [Connect B2C Commerce and Salesforce](https://help.salesforce.com/s/articleView?id=commerce.om_connect_b2c_and_salesforce_oobo.htm&release=264.0.0&type=5 "To get product and pricing data from B2C Commerce, set up a connection between B2C Commerce and your Salesforce org.")
7. [Add a Web Store Inventory Source for Exchanges with RMA (B2C Only)](https://help.salesforce.com/s/articleView?id=commerce.om_webstore_inventory_source_exchanges_rma.htm&release=264.0.0&type=5 "To use reservations when adding a new item to an exchange order, add a web store inventory source. Reservations help reduce out-of-stock errors by holding a product as soon as it’s placed in a cart.")
8. [Payments for Exchanges with RMA](https://help.salesforce.com/s/articleView?id=commerce.om_payments_exchanges_rma.htm&release=264.0.0&type=5 "Because an exchange can result in a partial refund for the customer, you must configure payments to process this refund. You can find payment activity in the order payment summary for each order.")

#### See Also

- [Exchanges with RMA Returns Overview](https://help.salesforce.com/s/articleView?id=commerce.om_exchanges_rma_overview.htm&release=264.0.0&type=5 "An exchange with an RMA return provides a more robust exchange experience for customers. Unlike a simple exchange, which only allows for same-cost variant exchanges, an exchange with RMA processes the return of the previous product before letting a customer service representative (CSR) order a new item, enter a new delivery address, and select a shipping method, all on behalf of the user. Finally, the CSR can process any refund or additional funds needed from the customer.")