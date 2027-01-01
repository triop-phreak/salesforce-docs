---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f466e8a343ce99196847f3ac73f3481d0a9f7a3f102d465573b173b5e64168b7
title: Updating Salesforce Records During Order Fulfillment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_updating_salesforce_records_during_order_fulfillment_233386.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_updating_salesforce_records_during_order_fulfillment_233386.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d477db0a1e61c7d865a50748c4cdd64e97f8a9816a5a381e8ee766ac13b53173
description: As a CSR, you may need to update existing Salesforce records during the order fulfillment process.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Updating Salesforce Records During Order Fulfillment

As a CSR, you may need to update existing Salesforce records during the order fulfillment process.

Updating records includes doing the following things:

- Store the order completion date on an order record.
- Mark a customer account as active after completion of the first order.
- Storing key service information on an account record, such as phone number, summary list of activated features, etc.
- Store a phone number that was originally an attribute of a line item as a field on a subscription account.
- Store the number of SIM changes a customer has done over time, which involves incrementing a field value on order completion.
- Update customer subscription (account) status after completing a suspend, resume, or disconnect order.

Such data typically helps agents to quickly understand the context and avoid looking in multiple places to collect bits of information.

You can support this requirement using Vlocity DataRaptors, Vlocity Integration Procedures, and Apex. Integration procedures and Apex classes create a mechanism to leverage your requirements to update any field on any record.

Schematically, the components are linked in the following structure:

![Orchestration Plan Definition showing how DataRaptors and Integration Procedures are used.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_invoke_dr.png)

- **[Set Up Non Case-Specific and Case-Specific Components](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_non_case_specific_and_case_specific_components_233418.htm&release=264.0.0&type=5)**  
    A common approach for setting up components for updating records during order fulfillment includes setting up five non-case specific artifacts only once, and then consuming them through two case-specific artifacts as you go.
- **[Key Components for Updating Salesforce Records During Order Fulfillment](https://help.salesforce.com/s/articleView?id=ind.comms_t_key_components_for_updating_salesforce_records_during_orderfulfillment_233484.htm&release=264.0.0&type=5)**  
    Key components for updating records during order fulfillment include Vlocity DataRaptors, Vlocity Integration Procedures, and Apex. Integration procedures and Apex classes create a mechanism to leverage your requirements to update any field on any record.