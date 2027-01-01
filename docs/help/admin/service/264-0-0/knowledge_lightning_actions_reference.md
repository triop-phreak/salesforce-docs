---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fecd441c2910c09a274d33f3df481ace8ddad4b1552f4393913f0a86b1b4880
title: When Are Lightning Authoring Actions Available?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_lightning_actions_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_actions_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 123b07abbe1bd4f504aa527a5f68de5c2c9131aece5f6f76751ddd1005d5ab1f
description: In Lightning Knowledge page layouts, actions are shown or hidden based on the article’s publication status. In Knowledge home, bulk actions appear on all list views for users with the appropriate permission.
products:
  - Service Cloud
release: "264"
---
# When Are Lightning Authoring Actions Available?

In Lightning Knowledge page layouts, actions are shown or hidden based on the article’s publication status. In Knowledge home, bulk actions appear on all list views for users with the appropriate permission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

An article's publication status, along with user permissions, determines the availability of knowledge actions.

  
| Action | Description | Record Status |
| --- | --- | --- |
| New | Create an article. | Knowledge home only |
| Clone | Create a new article from an existing one. Copy the fields you select and, optionally, attached files. | Draft, Published, and Archived |
| Edit | Edit a draft article. | Draft |
| Edit as Draft | Create a draft from a published article. If a draft exists, you don’t see this button. | Published |
| Assign | Change the Assigned To field for an article or translation. | Draft |
| Publish | Publish a draft article. When you publish a primary-language article, any translations in the publication queue are also submitted. | Draft |
| Delete Draft | Permanently delete drafts of primary-language or translated articles. You can’t recover deleted drafts. | Draft |
| Delete Article | Delete an archived article. | Archived |
| Change Owner | Set the article version's owner. The owner can be a user or a queue. Owners must have permission to read articles. | Draft |
| Change Record Type | Assign a new record type. This action can affect the page layout and available fields. | Draft |
| Archive | Archive a published article. Archive translations by archiving the primary-language article. | Published |
| Restore | Restore a draft from an archived article. You can restore the latest version of an archived article. You can also restore past versions of published articles from the record page while viewing the version you want to restore. | Archived |
| Submit for Approval | Send the article for approval and assign an approver. Approvals must be enabled. | Draft |
| Submit for Translation | Submit the article to the translation queue or assign to a user. Multiple languages must be enabled. | Draft, Published |

These bulk actions are available in Knowledge home:

- Assign
- Archive
- Delete Draft
- Delete Article
- Publish
- Restore
- Submit for Translation

#### See Also

- [Lightning Knowledge User Access](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_users_lex.htm&release=264.0.0&type=5 "Give your knowledge support reps access to articles in Lightning Knowledge. Specify which support reps in your company are Salesforce Knowledge users and can create, edit, archive, and delete articles. Create user profiles with the appropriate user permissions, and then assign users to these profiles.")
- [Page Layout Considerations for Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_page_layouts.htm&release=264.0.0&type=5 "A page layout determines which fields support reps can view and edit when entering data for an article. It also determines which sections appear when users view articles. You can customize the fields, actions, and related lists for each record type and user profile with page layouts.")