---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 58ce3c44c6fc9a910da793835050543815a39ac22b984bd413a51e4a3f337c76
title: Get Started with Integration Decision Guides
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/decision-guides/guides/get-started-integration-decision-guides.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/get-started-integration-decision-guides.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 0b2678d3b22022d8a4c5af0d1dac922f3f9181e68f44f02cb469b844d2763220
products:
  - Decision Guides
  - Architect Site Content Repo
---
# Get Started with Integration Decision Guides

This section provides practical guidance for choosing the right data integration tools and approaches for Salesforce. It covers outbound integrations, inbound integrations, and cross-org scenarios, helping architects design and implement data-layer integrations that balance performance, maintainability, and cost.

---

## Data Integration with Salesforce

[Data Integration with Salesforce](https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/data-integration) provides a comprehensive overview of Salesforce data integration tools and best practices:

- **Integration Tool Landscape**: Overview of Salesforce data integration tools, including low-code, hybrid, and pro-code options, with guidance on selecting the right tool for specific use cases.
- **Outbound Integrations**: Methods for sending data from Salesforce to external systems, including Change Data Capture, External Services, Heroku Connect, OmniStudio Integration Procedures, Salesforce Connect, MuleSoft Anypoint, and custom Apex solutions.
- **Inbound Integrations**: Approaches for bringing external data into Salesforce, with guidance on data replication versus virtualization and when to use each tool.
- **Cross-Org Integrations**: Recommended methods for sharing data between Salesforce orgs, including MuleSoft Anypoint, Heroku Connect, Native Salesforce APIs, Change Data Capture, and Salesforce Connect with Cross-Org Adapter, including guidance for replacing legacy Salesforce-to-Salesforce implementations.
- **Decision Framework**: Key considerations for selecting integration tools, such as existing tools and landscape, data flow requirements (timing, directionality, expected user experience), implementation complexity, maintainability, data volume, and platform limits.

Enables architects to choose the right integration tools and patterns for each scenario, minimizing unnecessary data replication, leveraging existing ESB/ETL solutions, and ensuring scalable, maintainable integrations that align with enterprise architecture principles.
