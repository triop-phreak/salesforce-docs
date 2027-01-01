---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b33fa751c839c4982fc0a6e1aed01faa263ab973a8eb262608bfba64d52ed60d
title: Discover Licenses and Permits and Answer FAQs with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_psc_lpi_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_psc_lpi_agentforce.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2f70d03cb00bd9469c3267a7fadd9619ce79d2f3934c9356fe0cb6675cbe0b2
description: Help constituents identify the licenses, permits, and inspections they need for their business or personal goals by interacting with an AI agent on your License and Permit portal. Grounded in your agency’s policy manuals, the agent answers FAQs to reduce agency workload. It asks prescreening questions to understand constituents’ needs and guides them through the pre-application process, reducing the number of incorrect submissions.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Discover Licenses and Permits and Answer FAQs with Agentforce

Help constituents identify the licenses, permits, and inspections they need for their business or personal goals by interacting with an AI agent on your License and Permit portal. Grounded in your agency’s policy manuals, the agent answers FAQs to reduce agency workload. It asks prescreening questions to understand constituents’ needs and guides them through the pre-application process, reducing the number of incorrect submissions.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where Agentforce Public Sector, formerly Public Sector Solutions, is enabled with the Agentforce for Public Sector and Agentforce for Public Sector Community add-ons. Employee use cases also require the Employee Experience for Public Sector add-on.

**How:** In Setup, configure the agent by using Agentforce and connect it to your Data 360 instance to ingest your unstructured policy manuals. Then, activate the prebuilt Licensing, Permit, and Inspection (LPI) Agent topic so the agent can answer questions about permit discovery by using Data 360’s retrieval augmented generation (RAG) capabilities. Also, assess constituent Licensing and Permit needs using the Business Rules Engine (BRE).

#### See Also

- [_Salesforce Help_: Constituent Agent for LPI Assistance with Agentforce](https://help.salesforce.com/s/articleView?id=ind.psc_lpi_assistance_with_agentforce.htm&type=5&language=en_US)