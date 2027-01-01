---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1e19c0362181cb78fc99cd710064113651bf8869da1f40606e3556e8012cc1a
title: Plan Your Knowledge Base in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_customizing_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_customizing_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60aadb9445852cc7dbaad7953a7aed081a590e0cd6e56151448e6e9fcf3a37e9
description: It's important that you consider your individual company’s needs while you develop a strategy for capturing and publishing your support team’s expertise. With a robust knowledge base, customers receive service faster or even solve their own issues.
products:
  - Service Cloud
release: "264"
---
# Plan Your Knowledge Base in Lightning Experience

It's important that you consider your individual company’s needs while you develop a strategy for capturing and publishing your support team’s expertise. With a robust knowledge base, customers receive service faster or even solve their own issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

 
| Consideration | Further Information |
| --- | --- |
| What types of articles and information do you want to include in the knowledge base? | [Set Up and Configure Lightning Knowledge](https://help.salesforce.com/articleView?id=knowledge_lightning_set_up.htm&type=5&language=en_US). [Record Type Considerations for Lightning Knowledge](https://help.salesforce.com/articleView?id=knowledge_lightning_record_types.htm&type=5&language=en_US), [Page Layout Considerations for Lightning Knowledge](https://help.salesforce.com/articleView?id=knowledge_lightning_page_layouts.htm&type=5&language=en_US), [Custom Fields on Articles](https://help.salesforce.com/s/articleView?id=service.knowledge_custom_field_types.htm&release=264.0.0&type=5 "The first step in creating a custom field for articles is choosing the field type.") |
| Who can write the articles? Who needs access to read the information? | [Lightning Knowledge User Access](https://help.salesforce.com/articleView?id=knowledge_setup_users_lex.htm&language=en_US), [Authoring Actions in Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_authoring.htm&release=264.0.0&type=5 "Use authoring actions like edit, publish, and restore to manage articles from the Knowledge home and article record pages. Administrators, support reps, and internal employees with the correct profile permissions can perform the actions.") |
| Do you need to categorize your information? | [Work with Data Categories](https://help.salesforce.com/articleView?id=category_whatis.htm&type=5#category_whatis&language=en_US), [Data Category Visibility](https://help.salesforce.com/articleView?id=category_visibility_whatis.htm&type=5#category_visibility_whatis&language=en_US) |
| Do you need to enhance search? | [Improve the Article Search Experience](https://help.salesforce.com/articleView?id=knowledge_search_improve.htm&type=5#knowledge_search_improve&language=en_US), [Enable Topics for Articles](https://help.salesforce.com/articleView?id=knowledge_topics.htm&type=5&language=en_US) |
| Do you need workflow or approval processes to manage article creation and publication? | [Workflow and Approvals for Articles](https://help.salesforce.com/articleView?id=knowledge_setup_wflow_approvals.htm&type=5#knowledge_setup_wflow_approvals&language=en_US), [Validation Rules](https://help.salesforce.com/articleView?id=knowledge_article_type_validation.htm&type=5#knowledge_article_type_validation&language=en_US) |
| Do you have an existing Knowledge base or documentation that you need to import? | [Import Existing Information into Salesforce Knowledge](https://help.salesforce.com/articleView?id=knowledge_article_importer.htm&language=en_US) |
| Are you supporting more than one language? | [Support a Multilingual Knowledge Base](https://help.salesforce.com/articleView?id=knowledge_setup_multilingual.htm&language=en_US) |
| Do you need support reps to follow articles in Chatter? | [Feed Tracking](https://help.salesforce.com/articleView?id=collab_feed_tracking_overview.htm&language=en_US) |
| Do you need to share your knowledge base externally? | [Give Customers Access to Your Knowledge Base Through Help Center](https://help.salesforce.com/articleView?id=networks_help_center_intro.htm&language=en_US) |
| Do you need guidelines, resources, and current discussions on the evolving world of knowledge orientated service? | Salesforce Knowledge is "KCS Verified" by the Consortium for Service Innovation, which recognizes best practices in customer support methodologies. By implementing [Knowledge-Centered Support](http://www.serviceinnovation.org/) (KCS) features, you can create more efficient collaboration within your team and provide pertinent and accurate information to your customers. |

Consider the following tips when planning and using Salesforce Knowledge:

- Create [synonym groups](https://help.salesforce.com/s/articleView?id=service.search_how_synonyms_work.htm&release=264.0.0&type=5 "Create synonym groups so words or phrases are treated equally in searches. When users search Salesforce Knowledge articles, they find matches for all terms in a synonym group.") in Salesforce Knowledge. Synonyms are words or phrases that are treated as equivalent in article searches, letting you optimize search results.
- Before setting up data categories, carefully plan your category groups and their hierarchies. Also, consider how your category hierarchy maps to your role hierarchy. For more information, see [Data Category Visibility](https://help.salesforce.com/s/articleView?id=service.category_visibility_whatis.htm&release=264.0.0&type=5 "Data category visibility can be set with roles, permission sets, permission set groups, or profiles. Data category visibility determines the individual data categories, categorized articles, and categorized questions that you can see.").
- Create custom reports on your Salesforce Knowledge data. You can also install the _Knowledge Base Dashboards and Reports_ app from the AppExchange to receive over two dozen helpful reports.
- Multiple support reps can edit the same article at the same time. If that occurs, your changes can be overwritten by a colleague without warning, even if you save your work frequently. To avoid accidental data loss, instruct all users who edit articles to edit only the articles they're assigned.
- Review your usage regularly to avoid storage shortages: from Setup, enter Storage Usage in the Quick Find box, then select **Storage Usage**.
- Public knowledge base users cannot rate articles.
- [Salesforce Files](https://help.salesforce.com/articleView?id=collab_files_overview.htm&type=5&language=en_US) allows support reps to attach documents to articles.
- You will lose your data if you convert a custom field on an article type into any other field type. Do not convert custom fields unless no data exists for the field.
- When renaming Salesforce Knowledge labels note that standard field names, like Title and URL Name, are fixed. You can’t change the labels for these fields on the article create and edit pages. If the organization is set to another language, these fields remain in the fixed label for that language.
- The Salesforce Knowledge search engine supports lemmatization, which is the process of reducing a word to its root form. With lemmatization, a search can match expanded forms of a search term. For example, a search for running matches items that contain _run_, _running_, and _ran_.
- Make sure that you have a clear understanding of how record types affect your knowledge base, and how to use them to display different layouts for different articles. For more information, see [Record Type Considerations for Lightning Knowledge](https://help.salesforce.com/articleView?id=knowledge_lightning_record_types.htm&type=5&language=en_US)
- Determine if you need to create automation for some of your record types. Automation can include quick actions, process builder, or flows. For example, you can create a rule that sends an email to an article manager when a support rep creates an article from a closed case.
- Determine if you need to create approval processes for some of your record types. For example, if you have a type of article that must have legal and management approval before it can be published externally, create an approval process for the article type. For more information, see [Workflow and Approvals for Articles](https://help.salesforce.com/articleView?id=knowledge_setup_wflow_approvals.htm&type=5&language=en_US).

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