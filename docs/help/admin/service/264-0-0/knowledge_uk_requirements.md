---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2c2b5e5454a4eaa93cdf121083a6dddd9db0380748bc3319a746019b853c47d
title: Unified Knowledge Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_uk_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_uk_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04825d02188d88b68a6ca2c192f5f9b5338b4a200d14eda7b805049d116acf8b
description: Before you set up Unified Knowledge, understand its requirements, considerations, and limitations.
products:
  - Service Cloud
release: "264"
---
# Unified Knowledge Requirements

Before you set up Unified Knowledge, understand its requirements, considerations, and limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Zoomin

You must agree to the Terms & Conditions with Zoomin Software in Setup to use Unified Knowledge. Salesforce collaborated with Zoomin Software to build Unified Knowledge. Unified Knowledge provides connectors to third-party systems, and the architecture to extract data from such systems, to transform data into HTML that loads in Salesforce. You configure all connectors within Salesforce Setup.

## Free Trial

Unified Knowledge is available as a free trial for 90 days in your sandbox org and 45 days in your production org, along with three connector instances to third-party knowledge sources. For example, if you use only the Google Drive connector, but for three Google Drives, you’ve reached the total limit. When the trial expires, third-party knowledge sources stop syncing with your production org and content updates no longer appear. Preexisting knowledge content isn’t deleted from Salesforce.

## Salesforce

- Unified Knowledge requires that Lightning Knowledge is set up in your production org.
- Setting up and viewing search results from Unified Knowledge requires the Service Cloud Unlimited Edition, or another edition that includes the Knowledge Add-On license. In addition, you and your team must have the Knowledge User licenses.

#### See Also

- [Unify Knowledge from Various Sources](https://help.salesforce.com/s/articleView?id=service.knowledge_uk_about.htm&release=264.0.0&type=5 "Unify your company’s knowledge from third-party systems such as SharePoint, Confluence, Google Drive, and websites within Salesforce. Expose the unified knowledge base across every support rep and customer search experience, and ground generative AI features for Einstein for Service apps.")
- [Unified Knowledge Considerations](https://help.salesforce.com/s/articleView?id=service.knowledge_uk_considerations.htm&release=264.0.0&type=5 "Before you set up Unified Knowledge, consider details about third-party knowledge connectors, import and synchronization, generative AI and Einstein for Service, record access and visibility, and search.")
- [Unified Knowledge Limitations](https://help.salesforce.com/s/articleView?id=service.knowledge_uk_limitations.htm&release=264.0.0&type=5 "Before you set up Unified Knowledge, review its limitations.")