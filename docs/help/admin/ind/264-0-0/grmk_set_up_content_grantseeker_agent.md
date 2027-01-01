---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e44e56455a28ae8f2c53f54182fc5cc3df6999f817f9305b81024077684b16bf
title: Set Up Content for the Applicant and Grantee Support Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_set_up_content_grantseeker_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_content_grantseeker_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9e41bb4156139576a301044ff523894f420b6fd1e0be6804485e155d3198c8f
description: Add the content sources that the Applicant and Grantee Support Agent uses when answering grantseeker questions.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Set Up Content for the Applicant and Grantee Support Agent

Add the content sources that the Applicant and Grantee Support Agent uses when answering grantseeker questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

The Applicant and Grantee Support Agent answers questions by searching Agentforce Data Libraries. These libraries are indexed collections of content that you configure and maintain. You can give the agent access to two types of content: uploaded PDF documents and Salesforce Knowledge articles. Set up one or both depending on how your organization manages grant information.

## Document Libraries

A document library lets the agent retrieve answers from PDF files you upload, such as grant guidelines, program briefs, compliance standards, and funding opportunity descriptions. When you create a document library, Salesforce indexes the files and creates a retriever that the agent can query. You then update the agent to reference that retriever.

Document libraries work well for content that doesn't change frequently and is already maintained as PDF files outside of Salesforce.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_important.png)

Important

The agent template is designed for a single grant program using one document library and one retriever. If your organization runs multiple grant programs, create a separate document library and retriever for each one. You also must update the Agent Script with instructions that tell the agent when to use each retriever and to ask clarifying questions to determine which grant a user is asking about.

See [Create a Document Library for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_create_document_library_grantseeker_agent.htm&release=264.0.0&type=5 "Upload PDF files to an Agentforce Data Library so the Applicant and Grantee Support Agent can retrieve answers from your grant documents.")

## Knowledge Article Libraries

A knowledge article library lets the agent retrieve answers from published Salesforce Knowledge articles organized under a grants-specific data category. Each article includes a question and an answer, making this format ideal for common inquiries about eligibility, deadlines, and application requirements.

Knowledge articles work well for content that changes more often, since you can update and republish an article without re-uploading files. They also give you more control over how answers are worded.

## Using Both Content Types Together

You can configure the agent to use both a document library and a knowledge article library at the same time. The agent searches both sources and returns the most relevant response. Use documents for comprehensive reference material and knowledge articles for targeted, frequently asked questions.

- **[Create a Document Library for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_create_document_library_grantseeker_agent.htm&release=264.0.0&type=5)**  
    Upload PDF files to an Agentforce Data Library so the Applicant and Grantee Support Agent can retrieve answers from your grant documents.
- **[Create a Knowledge Article Library for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_create_knowledge_library_grantseeker_agent.htm&release=264.0.0&type=5)**  
    Create and publish Knowledge Articles, then connect them to the Applicant and Grantee Support Agent through an Agentforce Data Library.