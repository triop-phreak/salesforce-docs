---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5d52b712f8b2c31519b9fd0508a6394bea26949ce51f657839d17acca2c0924
title: Delete Articles and Translations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_article_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_article_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7be6382003327f5852f123e7cf1a1fbbb5999ec6c17bf9470b3c352083a071bd
description: You can delete articles and translations on the Article Management tab or the detail page of the article or translation. Deleting permanently removes articles from the knowledge base. You can delete draft articles, draft translations of articles, or archived articles, but not published articles or translations.
products:
  - Service Cloud
release: "264"
---
# Delete Articles and Translations

You can delete articles and translations on the Article Management tab or the detail page of the article or translation. Deleting permanently removes articles from the knowledge base. You can delete draft articles, draft translations of articles, or archived articles, but not published articles or translations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note

- To delete published article and translations, first remove them from publication by choosing edit or archive.
- When a user without delete access cancels the editing on published article, the newly created article draft is not deleted automatically.

Deleting articles moves them to the Recycle Bin, where you can restore them if you change your mind. If you delete an article with translations, the translations are also moved to the Recycle Bin. However, if you delete a single translation, you can't restore it. Deleting an article or translation may fail if another user or the system simultaneously modifies it while the deletion is being processed. You receive an error message when this occurs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note

- Conflicts might occur when different support rep perform actions on the same articles simultaneously. Depending on who performs the action first, the articles will not be available for subsequent users though the articles still display momentarily in the articles list. Performing an action on these articles results in a conflict error.
- If you delete a draft article that is a working copy of a currently published article, the original published version is not affected but the draft version is permanently removed. It does not go to the Recycle Bin. You can edit the published version to work again on a draft copy.
- In Salesforce Classic, when a user without delete access cancels editing a published article, the newly created article draft isn’t deleted automatically. In Lightning Experience, when you edit a published article by clicking **Edit as Draft** and then click **Cancel**, the article draft isn’t deleted automatically.

#### See Also

- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")