---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 686be79812734386314eec7683e9050305f72ea6cacf7505177d13ba63d4f2e5
title: Search Indexes for IT Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_data_cloud_search_indexes.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_data_cloud_search_indexes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f9b4868e33c4b08339860fe51e15800320d57c407f5e0fceedd5b10c874d820
description: "Deploy the predefined search indexes included in the IT Service Data Kit to enable efficient searching across your IT service data. The data kit provides three key search indexes: Incident, Problem, and Knowledge. You can deploy the Incident and Problem search indexes directly as part of the main data kit deployment. The Knowledge search index, however, requires that the Knowledge Engagement data stream is configured and active, as it indexes data from external knowledge sources."
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Search Indexes for IT Service

Deploy the predefined search indexes included in the IT Service Data Kit to enable efficient searching across your IT service data. The data kit provides three key search indexes: Incident, Problem, and Knowledge. You can deploy the Incident and Problem search indexes directly as part of the main data kit deployment. The Knowledge search index, however, requires that the Knowledge Engagement data stream is configured and active, as it indexes data from external knowledge sources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> and <strong>Developer</strong> Editions with IT Service and <span>Data 360</span></td></tr></tbody></table>

The IT Service Data Kit includes three search indexes to seamlessly unify your IT service data in Data 360.

Search Indexes  
| Search Index | WHAT IT DOES |
| --- | --- |
| Incident | The Incident search index allows you to search across incident and related records, empowering your AI agents and support teams to quickly find relevant information for resolving issues. This index is automatically deployed when you install the data kit. |
| Problem | The Problem search index helps you search for problems and their related incidents, helping your team identify root causes and patterns. It provides a holistic view of recurring issues to improve proactive problem management. This index is also automatically deployed with the data kit. |
| Knowledge | The Knowledge search index is specifically designed to index data from external knowledge management systems. It enables AI agents to search for and retrieve relevant knowledge articles and self-service content to deflect cases and provide instant support. This index must be set up separately using the Agent Force Data Library. |