---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc2e4a765044efac44cdc5ce1d5b91ed647368484ce573179f536e40f88d0e53
title: Compare Versions of an Article
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_compare_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_compare_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afa126c86fe5da863ef6e82d9662288f5a6e60d719dc88bbbeade3316b911887
description: View what's changed between two versions of an article. Content that is added, deleted, or changed is highlighted side by side in the Article Version Comparison component.
products:
  - Service Cloud
release: "264"
---
# Compare Versions of an Article

View what's changed between two versions of an article. Content that is added, deleted, or changed is highlighted side by side in the Article Version Comparison component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Article Version Comparison is a component you can add to your Lightning pages. We recommend creating a tab in your layout for this tool so it’s available for your team when they need it.

![Article version comparison Compare button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/knowledge_version_comparison.png)

For the best experience, view an older version and then choose a newer version to compare. Content that's new in the compared version is green and underlined. Content deleted from the current version appears in red strikethrough text.

## Considerations

Keep these considerations in mind when you compare articles.

- The HTML tags show because the source code is used in the comparison. By comparing the HTML source, you can see differences in formatting and image or video links, indicating content that changed.
- Articles are compared character by character. For instance, “Online” and “Archived” share an ‘i’ and ‘e’.
    
    ![The publication status and version number compared side-by-side.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/knowledge_comparison_detail.png)
- You can use the Article Comparison component only for versions with the same record type and language.
- In Lookup fields, the linked record’s 18-character ID appears, such as the ID to identify users in Modified By and Created By fields.
- If another version is modified, created, or deleted while you view an article, it doesn't appear in the version dropdown. You can refresh the page to see the latest list of article versions.
- Comparing articles isn’t supported in Microsoft IE11 or the Microsoft Edge browser.