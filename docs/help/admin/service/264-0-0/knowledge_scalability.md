---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12e60472af6782a7985c57937a42fef252ea54b40658c82dfdaac8c6663aff88
title: Knowledge Scalability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_scalability.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_scalability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd62113d9a88856179bff607701eff3dc174242df3b9118517c7dbd177d02740
description: "Every Salesforce Knowledge article can have several versions: one draft, one published, and several archived versions, and each of these versions can have multiple translations. Thus, the total number of article versions in an org can be much higher than the number of articles. When scaling your org, pay attention to both the total number of article versions and edition-specific limits on articles."
products:
  - Service Cloud
release: "264"
---
# Knowledge Scalability

Every Salesforce Knowledge article can have several versions: one draft, one published, and several archived versions, and each of these versions can have multiple translations. Thus, the total number of article _versions_ in an org can be much higher than the number of _articles_. When scaling your org, pay attention to both the total number of article versions and edition-specific limits on articles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Each Salesforce edition has its own limits on Knowledge articles, versions, and language translations. Also, all editions share a maximum limit of total article versions allowed. Additionally, Classic Knowledge has a maximum limit of 25 article types, while Lightning Knowledge uses record types with a maximum limit of 200 per object. Keep all of these limits in mind when scaling your org.

The total number of Knowledge articles in an org is calculated as follows.

Total # of versions = (# of articles) _x_ (# of retained[1](#fntarg_1) versions per article) _x_ (# of translations per version)

For example, if you have 100,000 articles, each with a total of 5 versions (1 draft, 1 published, 3 archived), and 5 translations of each of those versions, you have 2,500,000 total article versions.

So in calculating your capacity needs, and determining which edition you need, think _versions_. Do you have a multilingual customer base with lots of translations? Do you have a rigorous editing process with many drafts? Do you keep archived versions of articles around for a long time?

## Knowledge Base Allocations by Edition

The following table lists the total minimum number of languages, articles, and versions per article permitted for each Salesforce edition by default. Each Salesforce edition also has a default maximum number of languages, articles, and versions per article, as well. You can view the default maximum limits [here](https://help.salesforce.com/s/articleView?id=000392616&type=1&language=en_US). For orgs created before the Spring '18 release, the default limit for all editions is 16 languages. To request an extension for these allocations, contact Salesforce support.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note If you require more than the allocated default maximum, you can ask Salesforce Support to increase the article limits.

 
| Edition | Article, Version, and Language Allocations |
| --- | --- |
| Essentials | 500 articles, 10 versions per article, 1 language |
| Professional | 500 articles, 10 versions per article, 1 language |
| Enterprise | 50,000 articles, 10 versions per article, 5 languages |
| Developer | 50,000 articles, 10 versions per article, 5 languages |
| Unlimited | 150,000 articles, 10 versions per article, 10 languages |

If you require more than the allocated default maximum, you can ask Salesforce Support to increase the article limits. Limits on versions retained per article don’t include versions linked to objects such as cases, work items, and undeletable lookup fields. So, for example, an article might have 25 versions, even if the default limit is 10 versions per article, if 15 of those versions are linked to cases. However, versions attached to objects such as cases count towards the total number of versions per org.

## Monitoring Article and Version Counts

To see how many versions and articles you have:

- Go to Settings.
- In the Search box, type Storage Usage.
- Select **Storage Usage**.

![Knowledge article version usage](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/KnowledgeStorage_02b.png)

The total number of versions in the org is listed under “Knowledge Versions.” The number of articles in the org is listed under “Knowledge.”

#### See Also

- [Plan Your Knowledge Base in Lightning Experience](https://help.salesforce.com/s/articleView?id=service.knowledge_customizing_lex.htm&release=264.0.0&type=5 "It's important that you consider your individual company’s needs while you develop a strategy for capturing and publishing your support team’s expertise. With a robust knowledge base, customers receive service faster or even solve their own issues.")
- [Plan Your Knowledge Base in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.knowledge_customizing.htm&release=264.0.0&type=5 "It's important that you consider your individual company’s needs while you develop a strategy for capturing and publishing your support team’s expertise. With a robust knowledge base, customers receive service faster or even solve their own issues.")

[1](#fnsrc_1) “Retained” articles can include not just versions you’ve created, but versions attached to other objects, such as cases or work items.