---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9240820a2a44549a58d9120f9b0ea5d7792b0f752894d8ae3d8a1192f7165123
title: Unified Knowledge Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_uk_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_uk_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa2c1d6151568758de1837bcc5c7ef14918295405073457e8c0c5bcf725eae6c
description: Before you set up Unified Knowledge, review its limitations.
products:
  - Service Cloud
release: "264"
---
# Unified Knowledge Limitations

Before you set up Unified Knowledge, review its limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Read-only Articles, Deletion, and Video Limitations

- Third-party knowledge that is imported and synced in Salesforce is read-only. You can’t change or update articles from third-party sources in Salesforce. Images from external articles are also stored in Salesforce along with links to embedded videos. Videos are only embedded from approved Salesforce video sites. See [Add Videos with the HTML Editor](https://help.salesforce.com/s/articleView?id=platform.fields_using.htm&type=5&language=en_US).
- You can’t use the Salesforce user interface to delete individual, third-party knowledge articles stored in Salesforce. Synchronization between Salesforce and third-party knowledge, along with the publication status of external articles, determines whether they appear in Salesforce. You can delete a configured third-party knowledge connector (with or without its associated articles) from the Unified Knowledge Sources section on the Unified Knowledge page in Setup.
- We don’t support using `<video/>` tag to embed videos in knowledge articles. If you use the `<video/>` tag to embed videos, the video content doesn’t appear in the knowledge article.

## Article Display and Rendering Limitations

- Any non-image links from third-party articles display only as text when imported or synced into articles in Salesforce.
- In the Salesforce mobile app and the Safari browser on iPads, only the first page of PDFs display. Additionally, in the Salesforce mobile app for Android, you’re asked to download PDFs rather than them appearing.
- If you click the **Insert Article on Email**, **Insert Article into Social Post**, or **Insert Article into Conversation** action on articles imported or synced from PDFs, the text content of the PDF is added to the email without any formatting. See [Share Articles in Channels in Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_agent_article_contents_lex.htm&type=5&language=en_US).

## Knowledge and Storage Limitations

Because third-party knowledge is imported into the Knowledge Article object in Salesforce, it counts towards your org’s Knowledge limits and overall storage limits. The default org limit for articles is 50,000. To increase limits, log a case with Salesforce Customer Support to increase limits. See [Knowledge Article Limit Increase Requests](https://help.salesforce.com/s/articleView?id=000392616&type=1&language=en_US).

## Article Character Limitations

When Salesforce imports and converts third-party sources to HTML, which is loaded into a rich text field on Knowledge articles, a maximum of 131,000 characters is allowed on each article. Characters that exceed that limit are excluded from the article. To increase this limit, contact your Salesforce Customer Support and ask about enrolling in the pilot program for Knowledge large content storage.

## Data 360 Integration Limitations

- Unified Knowledge can create a maximum of 200,000 articles each day. See [Content Version](https://help.salesforce.com/s/articleView?id=000386874&type=1&language=en_US) publication limits.
- Articles up to 100 MB are generated as Content Documents records, which store articles’ rich text contents.
- Articles exceeding 25 MB aren't indexed for search.

#### See Also

- [Unify Knowledge from Various Sources](https://help.salesforce.com/s/articleView?id=service.knowledge_uk_about.htm&release=264.0.0&type=5 "Unify your company’s knowledge from third-party systems such as SharePoint, Confluence, Google Drive, and websites within Salesforce. Expose the unified knowledge base across every support rep and customer search experience, and ground generative AI features for Einstein for Service apps.")
- [Unified Knowledge Requirements](https://help.salesforce.com/s/articleView?id=service.knowledge_uk_requirements.htm&release=264.0.0&type=5 "Before you set up Unified Knowledge, understand its requirements, considerations, and limitations.")
- [Unified Knowledge Considerations](https://help.salesforce.com/s/articleView?id=service.knowledge_uk_considerations.htm&release=264.0.0&type=5 "Before you set up Unified Knowledge, consider details about third-party knowledge connectors, import and synchronization, generative AI and Einstein for Service, record access and visibility, and search.")