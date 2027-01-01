---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82300c7e18a4900c40ad95f7156bc7b0930d2898ed4ddc367b0b65eec6fa26e7
title: Create a Knowledge Base with Salesforce Knowledge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_whatis.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_whatis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93ed9fba36406b65e205a4c948e894d45b7677c6e3edc2897099cf625716c672
description: Give website visitors, customers, partners, and service reps the ultimate support tool. Create a knowledge base of articles that can be securely shared.
products:
  - Service Cloud
release: "264"
---
# Create a Knowledge Base with Salesforce Knowledge

Give website visitors, customers, partners, and service reps the ultimate support tool. Create a knowledge base of articles that can be securely shared.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Your Salesforce Knowledge base is built from knowledge articles, which are documents of information. Articles can include information on process, like how to reset your product to its defaults, or frequently asked questions, like how much storage your product supports.

Experienced service reps and internal writers write the articles. They can also draft articles directly from records, such as cases, incidents, or work orders with generative AI. See [Einstein Knowledge Creation](https://help.salesforce.com/s/articleView?id=service.knowledge_creation_parent.htm&language=en_US&type=5). The articles are then published and can be used internally or externally in a range of channels. You can publish articles in customer and partner sites and public websites or share articles in social posts and emails. Control where and what information is published or shared based on the article page layouts, user profiles, actions, and other settings.

You can use Knowledge in both Salesforce Classic and Lightning Experience. Orgs new to Knowledge use Lightning Knowledge, which is generally available. If your org already uses Knowledge in Salesforce Classic, consider using the Lightning Knowledge Migration Tool and switching to Lightning Knowledge.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Enabling Lightning Knowledge changes your org's data model to use record types rather than article types. After you enable Lightning Knowledge, you can't disable it. Before enabling Lightning Knowledge, orgs with multiple articles types require data migration to consolidate article types. Test in a sandbox or trial org before enabling in production.

- **[Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5)**  
    Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.
- **[Compare Lightning Knowledge with Classic Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_compare_classic_lightning.htm&release=264.0.0&type=5)**  
    Review the differences between Knowledge in Salesforce Classic and Knowledge in Lightning Experience.
- **[Knowledge Limitations in the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=service.knowledge_limits_mobile.htm&release=264.0.0&type=5)**  
    Knowledge articles are available in the Salesforce apps for Android version 8.0 or later and iOS, version 10.0 or later. Learn what's different or not available in the app.
- **[Build Your Knowledge Base in Lightning Experience](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_parent_admin.htm&release=264.0.0&type=5)**  
    Manage your knowledge base in Lightning Experience. With Lightning Knowledge, you get the benefits of standard objects that work like other Salesforce objects.
- **[Build Your Knowledge Base in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.knowledge_setup.htm&release=264.0.0&type=5)**  
    Create a library of knowledge articles in Salesforce Classic. Before you get started, assign Knowledge User licenses to yourself and your team.
- **[Further Setup for Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_further_setup.htm&release=264.0.0&type=5)**  
    It’s time to keep building your knowledge base. You can add workflows and approvals, track field history, and add validation rules.
- **[Import External Content into Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_article_importer.htm&release=264.0.0&type=5)**  
    Import external articles or an information database into Salesforce Knowledge. To move content from Classic to Lightning Knowledge, use the migration tool.
- **[Improve the Knowledge Article Search Experience](https://help.salesforce.com/s/articleView?id=service.knowledge_search_improve.htm&release=264.0.0&type=5)**  
    To improve the Salesforce knowledge article search experience, enable search highlights, snippets, synonyms, promoted terms, topics, and case keywords.
- **[Use the Enterprise Knowledge Component](https://help.salesforce.com/s/articleView?id=service.knowledge_use_ek_component.htm&release=264.0.0&type=5)**  
    The Enterprise Knowledge component connects your team to your knowledge base, making it easy to access the information they need. In the Service Console, service reps can search for and attach relevant articles to cases and other records. It offers a streamlined search across all internal and external sources, presenting the content in a uniform ‌format, regardless of its origin or type.
- **[Use Salesforce Standard Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_use_parent.htm&release=264.0.0&type=5)**  
    Search for articles in Salesforce Classic or Lightning Experience. Get the most from your articles by sharing them in the case feed and using the Knowledge component.
- **[Manage Articles and Content with Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_parent_agent_intro.htm&release=264.0.0&type=5)**  
    Create and manage your company information and securely share it when and where it’s needed. Learn how to draft, publish, translate, and manage Knowledge articles.
- **[Reuse Content Across Articles with Knowledge Blocks](https://help.salesforce.com/s/articleView?id=service.knowledge_blocks_about.htm&release=264.0.0&type=5)**  
    Knowledge Blocks are modular pieces of content like a legal disclaimer, company address, or a set of standard steps that you author once and insert into multiple Knowledge articles. Publishing an update to a block can automatically update every article that uses it, so shared content stays consistent without manual edits to each article. Blocks are most valuable when the same verified content must appear in several articles and stay in sync across all of them.
- **[Find Similar Articles with Knowledge Similarity](https://help.salesforce.com/s/articleView?id=service.knowledge_similarity_about.htm&release=264.0.0&type=5)**  
    When your authors write, review, or draft a knowledge article—manually or by using AI—they can check for existing articles that cover similar content. Authors can reuse or update an existing article instead of creating a duplicate, which keeps your knowledge base consistent, accurate, and easier to maintain.
- **[Get Started with Article Quality Analysis](https://help.salesforce.com/s/articleView?id=service.knowledge_article_quality_about.htm&release=264.0.0&type=5)**  
    Article Quality analyzes your Knowledge articles, identifies structural issues, and suggests corrections. The analysis results help you refine your content and maintain consistent quality across your knowledge base.
- **[Organize Articles and Improve Navigation with Knowledge Maps (Generally Available)](https://help.salesforce.com/s/articleView?id=service.knowledge_maps_about.htm&release=264.0.0&type=5)**  
    Knowledge Maps organize your articles in a hierarchical structure, making it easier for users to discover and navigate content while maintaining a consistent and well-structured knowledge base.
- **[Gather Feedback on Knowledge Articles with Knowledge Feedback](https://help.salesforce.com/s/articleView?id=service.knowledge_feedback_about.htm&release=264.0.0&type=5)**  
    By using Knowledge Feedback, you can collect feedback on Knowledge articles and assign each feedback response to the appropriate people or groups to act on the feedback. You can collect feedback from users on articles within the org or through Experience Cloud. Each user can give more than one feedback response.
- **[Support Knowledge Articles in Multiple Languages](https://help.salesforce.com/s/articleView?id=service.knowledge_translation_overview.htm&release=264.0.0&type=5)**  
    Reach a wider audience by providing knowledge articles in any Salesforce-supported languages. Translate articles in-house or work with a localization vendor.
- **[Create Data Categories for Articles, Answers, and Ideas](https://help.salesforce.com/s/articleView?id=service.category_parent_admin.htm&release=264.0.0&type=5)**  
    Data categories are used in Salesforce to organize and control access to groups of information. Data categories are used in Salesforce Knowledge, Ideas, Answers, and Chatter Answers.
- **[Sharing for Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_sharing.htm&release=264.0.0&type=5)**  
    Control access to knowledge articles in Lightning Experience with organization-wide defaults, owner role hierarchy-based access, and sharing rules.

#### See Also

- [Lightning Knowledge Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/lightning_knowledge_guide.pdf)
- [Salesforce Knowledge Guide (Classic)](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_knowledge_implementation_guide.pdf)