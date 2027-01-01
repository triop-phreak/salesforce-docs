---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17b6f06e219c8c7d0254fc1e023b795db93f945f1fae62e507c98c8f032f9c6d
title: Limitations and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_ek_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_ek_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f634f249a64b1aa641e838e90655b84d96ca65252f6f2dacdbb6c44107a0c3e
description: Before you start using Enterprise Knowledge, review its limitations.
products:
  - Service Cloud
release: "264"
---
# Limitations and Considerations

Before you start using Enterprise Knowledge, review its limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- **Data 360 Companion orgs support only the default data space.** Only Harmonized Data Model Objects (HDMOs) and Harmonized Unstructured Data Model Objects (HUDMOs) from the default data space are available. You can't select HDMOs or HUDMOs from other data spaces when you configure search settings or query configurations.
- **Hover previews work only for text and HTML content.** In the Enterprise Knowledge component, hover previews for external articles are available only when the content type is text or HTML. Articles with other content types don't show a hover preview.
- **Article recommendations aren't supported.** The Enterprise Knowledge component doesn't show article recommendations.
- **Search result filtering isn't supported.** The Enterprise Knowledge component doesn't support filtering search results by language, data categories, or similar criteria.
- **Sharing external content through communication channels isn't supported.** The Enterprise Knowledge component doesn't support sharing harmonized external content through channels, such as email and messaging.
- **The source for core harmonized articles appears as External Knowledge.**
- **Article attachments appear in search results but not on the article page.**
- **Agentforce Coworker requires Amazon Bedrock to be enabled.** Amazon Bedrock is on by default, but you can turn it off in Einstein Setup. If Amazon Bedrock is disabled, Agentforce Coworker isn't available in the Enterprise Knowledge component.
- **Don't pop out the component while Agentforce is generating an answer.** If you open the Enterprise Knowledge component in a new window while Agentforce is processing, the answers might not appear or behave as expected. Wait for the answer to appear before you click the pop-out in a new window icon.

#### See Also

- [_Salesforce Help_: Content Harmonization Known Limitations](https://help.salesforce.com/s/articleView?id=data.c360_a_content_harmonization_known_limitations.htm&type=5&language=en_US)
- [_Salesforce Help_: Unstructured Data File Formats and Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_content_harmonization.htm&type=5&language=en_US)