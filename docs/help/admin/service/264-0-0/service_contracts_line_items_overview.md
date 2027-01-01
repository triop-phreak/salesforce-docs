---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a42d512263ecda99edd078130c640cec877d8f93839e16e053d4cb22ba98aadb
title: Work with Contract Line Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_contracts_line_items_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_contracts_line_items_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f62a3980dd9c2af10f966932cb923aad788b28aacab2c282f3e446d90fd9bad4
description: Contract line items are those products covered by a service contract, not by a general contract. You can only use contract line items if you use products in Salesforce.
products:
  - Service Cloud
release: "264"
---
# Work with Contract Line Items

Contract line items are those products covered by a service contract, not by a general contract. You can only use contract line items if you use products in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

A service contract’s line items are listed in the Contract Line Items related list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Community users can access Contract Line Items wherever they access Service Contract. Schedules aren’t available for contract line items.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_example.png)

Example You can create a service contract that covers products X, Y, and Z, and then create entitlements on the service contract that are assigned to contacts on an account. When one of the contacts calls support, the support rep checks whether the entitlement associated with the service contract is active. If it’s active, the support rep can support any of the line item products that are covered by the service contract.

- **[Guidelines for Working with Contract Line Items](https://help.salesforce.com/s/articleView?id=service.service_contracts_line_item_creating.htm&release=264.0.0&type=5)**  
    Contract line items are products covered by a service contract. Learn how to perform basic actions on contract line items.
- **[Contract Line Item Fields](https://help.salesforce.com/s/articleView?id=service.service_contracts_line_item_fields.htm&release=264.0.0&type=5)**  
    Contract line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.