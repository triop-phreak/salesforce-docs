---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37ea259389a09b1819e497c46a99a7cafbd1684c8c42b78c70c58092e1907df5
title: Considerations for Complaint Management with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_considerations_for_complaint_resolution_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_considerations_for_complaint_resolution_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91021acdf4d5bb4b7277fbb0f9467bb19cf958c9757b1b2d4cc019dcce567b56
description: Learn about some key factors that affect the agent’s behavior when customized for complaint management.
products:
  - Public Sector
release: "264"
---
# Considerations for Complaint Management with Agentforce

Learn about some key factors that affect the agent’s behavior when customized for complaint management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

- The Email Complaint Participant flow uses the Send Email flow action to send emails to complainants and perpetrators. Each licensed org can send single emails to a maximum of 5,000 external email addresses, or recipients, per day. A day is based on Greenwich Mean Time (GMT). After you’ve sent 5,000 external emails in a day, the agent can’t send new emails to complaint participants until the next day. See [Flow Core Action: Send Email](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_sendemail.htm&language=en_US).
- The Complaint Resolution subagent requires data from the Public Complaint and Regulatory Code objects in Data 360. The Complaint-to-Case subagent requires data from the Case object.

#### See Also

- [Considerations for Agentforce for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_considerations_for_agentforce_for_public_sector_solutions.htm&release=264.0.0&type=5 "Before creating an agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.")