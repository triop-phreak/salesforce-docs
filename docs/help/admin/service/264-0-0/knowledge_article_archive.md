---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c830918702e17a44843fc32a15f70de2c549475f087d7b8233586199e6ba330c
title: Archive Articles and Translations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_article_archive.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_article_archive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a8c8b49f0052bdef729444cf0aff813132fe053c617bb5beb69746283626e4b
description: Archiving removes published articles and translations that are obsolete so they no longer display to support reps and customers on your organization's Salesforce Knowledge channels.
products:
  - Service Cloud
release: "264"
---
# Archive Articles and Translations

Archiving removes published articles and translations that are obsolete so they no longer display to support reps and customers on your organization's Salesforce Knowledge channels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

You can archive published articles and translations on the Article Management tab. You can choose to archive either real time (now) or schedule the archival.

Articles you're archiving now move directly to the Archived Articles view. Articles you scheduled for archiving later continue to display on the Published Articles view, now with the pending icon (an orange clock). Hover over the icon to see the archive date. On the archive date, the article automatically moves to the Archived Articles view.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note

- Conflicts can occur when different support reps perform actions on the same articles simultaneously. Depending on who performs the action first, the articles will not be available for subsequent users though the articles still display momentarily in the articles list. Performing an action on these articles results in a conflict error.
- If you edit a published article that is scheduled for archiving, you also cancel the archiving.
- If an article has a published translation with a draft version, on archive, the draft version is deleted.
- Archiving a Knowledge article in Lightning Experience also permanently deletes any published translations of the article.
- You can't archive an article's primary version when it still has an associated draft version.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip To cancel a scheduled archive, click **Cancel Archive** on the article detail page.

#### See Also

- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")