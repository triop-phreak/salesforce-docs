---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 071ee908ef86a204d2f4bb22067466a30b42f21941993b3465bef33617a64f63
title: Embed Analytics for Communications-Business Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_comms_bus_embed_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_comms_bus_embed_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e582e72af073ae800309084385edfe8b774d5a4940c11c3bd196f9eb67ce6aa
description: Create an app from the Analytics for Communications - Business template, and share it with your users.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Embed Analytics for Communications-Business Dashboards

Create an app from the Analytics for Communications - Business template, and share it with your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Developer edition and for an extra cost in Enterprise, Performance, and Unlimited editions.</td></tr></tbody></table>

The Analytics for Communications - Business app includes dashboards that you can embed and access in Lightning Experience pages and Salesforce Classic experiences. Some dashboards require filters to be added when embedding. In this case, you must use filters for the Quote and Account Insights embedded dashboards.

The Account Insights dashboard requires filters to be added when embedding it. Use the following syntax: `{"datasets":{"Quote":[{"fields":["AccountId"],"filter":{"operator":"in","values":["$Id"]},"locked":true,"hidden":true}],"Order":[{"fields":["AccountId"],"filter":{"operator":"in","values":["$Id"]},"locked":true,"hidden":true}],"Opportunity":[{"fields":["AccountId"],"filter":{"operator":"in","values":["$Id"]},"locked":true,"hidden":true}]}}`

The Quote Insights embedded dashboard requires filters to be added when embedding the dashboard. Use the following syntax: `{"datasets":{"Quote":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]},"locked":true,"hidden":true}],"OrderItem":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]},"locked":true,"hidden":true}],"QuoteMember":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]},"locked":true,"hidden":true}]}}`

For general instructions on embedding dashboards, see [Embed Dashboards Everywhere](https://help.salesforce.com/s/articleView?id=analytics.bi_embed.htm&release=264.0.0&type=5 "Embed CRM Analytics dashboards in every Salesforce experience.") in Salesforce Help.

For instructions on filtering embedded dashboards, see [Filter and Selection Syntax for Embedded Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_filters.htm&release=264.0.0&type=5 "To specify filters or dashboard selections that require JSON strings, use the Filter attribute of the LWC CRM Analytics Dashboard component or the Filter String attribute of the embedded CRM Analytics Dashboard Aura component.") in Salesforce Help.