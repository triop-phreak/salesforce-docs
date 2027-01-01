---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 503a7b18c7fb3e6ee1463968770ec56aeed903fff1181ed24ecb8a56cef02e07
title: Considerations for Compliance Management with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_considerations_for_compliance_management_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_considerations_for_compliance_management_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55253ad60f18469305dacf4b0631c05d88c5b21a4315c3c81abec10121e49e73
description: Learn about some key factors that affect the agent’s behavior when customized for Compliance Management.
products:
  - Public Sector
release: "264"
---
# Considerations for Compliance Management with Agentforce

Learn about some key factors that affect the agent’s behavior when customized for Compliance Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

- The Send Visit Summary Email flow uses the Send Email flow action to send emails to the primary business owner. Each licensed org can send single emails to a maximum of 5,000 external email addresses, or recipients, per day. A day is based on Greenwich Mean Time (GMT). After you’ve sent 5,000 external emails in a day, the agent can’t send new emails to complaint participants until the next day. See [Flow Core Action: Send Email](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_sendemail.htm&language=en_US).
- The visit summary email can include up to 45 records cumulatively across these objects: Regulatory Code Violation, Violation Enforcement Action, and Regulatory Transaction Fee. Exceeding this limit can cause the large language model (LLM) to generate unexpected email output.
- You can upload multiple policy documents to the Agentforce Data Library and use a single retriever ID to handle the files.