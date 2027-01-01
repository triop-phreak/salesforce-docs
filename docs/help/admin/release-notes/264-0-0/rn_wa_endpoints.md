---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a905a598bbc09752db3f91f8000e1e38420ef1e43ccc5f1aa709861609b7a8f9
title: Present Customers with Data from External Sources in Dynamic WhatsApp Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_wa_endpoints.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_wa_endpoints.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c9fafb311b1dad87876c6970fd7100ed18da31240c1187d054bbf7c5b13badc
description: Increase the accuracy of appointment booking, product browsing, feedback giving, and many more use cases by pulling in data from external sources. WhatsApp Dynamic Flows now supports endpoints in single-select, multi-select, dropdown, and date picker fields, and a footer. For example, a doctor’s office could ask a customer which body part is hurting, and then send the customer’s selection to the endpoint to return a list of doctors who specialize in that area. Previously, all possible selections in a dynamic flow form presented data that already existed within Salesforce, limiting the scope of what forms could collect.
products:
  - Cross Cloud
release: "264"
---
# Present Customers with Data from External Sources in Dynamic WhatsApp Flows

Increase the accuracy of appointment booking, product browsing, feedback giving, and many more use cases by pulling in data from external sources. WhatsApp Dynamic Flows now supports endpoints in single-select, multi-select, dropdown, and date picker fields, and a footer. For example, a doctor’s office could ask a customer which body part is hurting, and then send the customer’s selection to the endpoint to return a list of doctors who specialize in that area. Previously, all possible selections in a dynamic flow form presented data that already existed within Salesforce, limiting the scope of what forms could collect.

**Where:** This change applies to Unified WhatsApp and Service Cloud WhatsApp. [View required editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&language=en_US).

**How:** In your Apex Form messaging component, open the Flows component format. Select **True** in the Enable Endpoint dropdown menu, and then enter a URL in the Endpoint URL field.

Open a screen, and choose a screen element such as single-select, dropdown, multi-select, date picker or footer. Select **Data Exchange** from the On Select Action field. Then configure the JSON payload.

#### See Also

- [_Salesforce Help_: WhatsApp Flows](https://help.salesforce.com/s/articleView?id=service.whatsapp_flows.htm&language=en_US)
- [_Salesforce Help_: Use Case: Use an Endpoint to Populate a Screen with an External Data Source](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_flow_endpoint_use_case.htm&language=en_US)