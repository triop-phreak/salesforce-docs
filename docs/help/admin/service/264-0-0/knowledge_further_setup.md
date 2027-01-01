---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0074afb078255540e5fb32526e6ab2fcf9d7dbcf410643a568c1c5a3107ff6b
title: Further Setup for Salesforce Knowledge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_further_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_further_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a312376de49af389b2c3ed33fcd82ddaf32d438555213a2560cfd13b42f46db8
description: It’s time to keep building your knowledge base. You can add workflows and approvals, track field history, and add validation rules.
products:
  - Service Cloud
release: "264"
---
# Further Setup for Salesforce Knowledge

It’s time to keep building your knowledge base. You can add workflows and approvals, track field history, and add validation rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- **[Knowledge Settings](https://help.salesforce.com/s/articleView?id=service.knowledge_settings.htm&release=264.0.0&type=5)**  
    From the Knowledge Settings page, you can create a knowledge base experience for your support reps, partners, and customers.
- **[Knowledge Scalability](https://help.salesforce.com/s/articleView?id=service.knowledge_scalability.htm&release=264.0.0&type=5)**  
    Every Salesforce Knowledge article can have several versions: one draft, one published, and several archived versions, and each of these versions can have multiple translations. Thus, the total number of article _versions_ in an org can be much higher than the number of _articles_. When scaling your org, pay attention to both the total number of article versions and edition-specific limits on articles.
- **[Control Data Integrity with Validation Rules](https://help.salesforce.com/s/articleView?id=service.knowledge_article_type_validation.htm&release=264.0.0&type=5)**  
    Ensure that your article content is compliant with your company standards. Create validation rules for each article type to check whether required fields have the appropriate values based on the article’s status.
- **[Define Validation Status Picklist Values](https://help.salesforce.com/s/articleView?id=service.knowledge_validation_picklist.htm&release=264.0.0&type=5)**  
    When the Validation Status field is enabled on the Knowledge Settings page, you can create picklist values that show the state of the article. For example, values could be Validated, Not Validated, or Needs Review.
- **[Modify Default Category Group Assignments for Articles](https://help.salesforce.com/s/articleView?id=service.knowledge_category_assignment.htm&release=264.0.0&type=5)**  
    Salesforce Knowledge uses data categories to classify articles. Data categories are organized in category group. After creating category groups, admins decide which groups to use for Salesforce Knowledge articles. For example, if your org uses both the Answers and Salesforce Knowledge, you might want one category group to be used by the answers site and two other category groups for articles. Answers and articles can use the same category group. Authors can assign up to eight data categories from one category group to an article so that users searching for articles can find and filter by category. By default, all the category groups you create are assigned to Salesforce Knowledge
- **[Filter Articles with Data Category Mapping](https://help.salesforce.com/s/articleView?id=service.knowledge_category_mapping.htm&release=264.0.0&type=5)**  
    Make suggested articles more relevant when solving cases. Map case fields to data categories to filter for articles assigned to those data categories. For example, cases with a field for which product they are about can be mapped to the data category of that product. Articles assigned that category or product, are filtered to the top of the suggested article list.
- **[Flow Approvals for Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_flow_approvals.htm&release=264.0.0&type=5)**  
    Add and manage more complex, multi-stage approval processes to your knowledge base. Use Flow Orchestrator approval processes for easier customization, flexibility, and reporting on article approvals.
- **[Workflow and Approvals for Articles](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_wflow_approvals.htm&release=264.0.0&type=5)**  
    Creating processes where Knowledge experts review, validate, and approve articles for publication is critical to creating a trustworthy knowledge base. Implementing approval processes with Salesforce Knowledge gives you more control over the content and publication of your articles.
- **[Custom Fields for Articles](https://help.salesforce.com/s/articleView?id=service.knowledge_custom_field_types.htm&release=264.0.0&type=5)**  
    The first step in creating a custom field for articles is choosing the field type.
- **[Field-Level Security on Articles](https://help.salesforce.com/s/articleView?id=service.knowledge_custom_field_fls.htm&release=264.0.0&type=5)**  
    Field-level security lets administrators restrict readers' access to specific fields on detail and edit pages. For example, you can make a “Comment” field in an article visible for Internal App profiles but not for public Experience Cloud profiles.
- **[Article History Tracking (Lightning Experience)](https://help.salesforce.com/s/articleView?id=service.knowledge_history_tracking_lightning.htm&release=264.0.0&type=5)**  
    Track the history of certain fields in articles. If you have history tracking enabled, open an article and click **Version** to see a version history list. You can also set tracking for the article type and track the full history of an article and its versions. Article events are tracked for up to 18 months.
- **[Article History Tracking (Salesforce Classic)](https://help.salesforce.com/s/articleView?id=service.knowledge_history_tracking.htm&release=264.0.0&type=5)**  
    You can track the history of certain fields in articles. If you have history tracking enabled, open an article of that type and click **Version** to see a version history list. You can also set tracking for the article type and track the full history of an article and its versions. Article events are tracked for up to 18 months.
- **[Set Up Knowledge Component Actions](https://help.salesforce.com/s/articleView?id=service.knowledge_send_articles.htm&release=264.0.0&type=5)**  
    Solve issues quickly with the articles in your knowledge base, and choose how customers see the article. Use Knowledge component actions to share article contents or links from your Salesforce and Experience Cloud sites.
- **[Set Up Knowledge for Enhanced LWR Sites](https://help.salesforce.com/s/articleView?id=service.knowledge_set_up_lwr.htm&release=264.0.0&type=5)**  
    Help your customers self-serve with Knowledge pages and components in enhanced LWR sites.
- **[Add Table of Contents to Knowledge Article Pages](https://help.salesforce.com/s/articleView?id=service.knowledge_table_of_contents.htm&release=264.0.0&type=5)**  
    To quickly see the sections in Knowledge articles and improve navigation, add the Table of Contents (TOC) component to new and existing articles in your knowledge base. You can add the TOC ‌only to articles in HTML format, not PDFs or other nonHTML formats.
- **[Use Dynamic Q&A for Knowledge Articles](https://help.salesforce.com/s/articleView?id=service.use_dynamic_q_a_for_knowledge_articles.htm&release=264.0.0&type=5)**  
    Dynamic Q&A lets knowledge article readers browse common questions while reading an article. It highlights the most relevant questions and answers, helping them find the information they need quickly, reducing case creation, and enhancing self-service.
- **[Show Summaries for Knowledge Article](https://help.salesforce.com/s/articleView?id=service.set_up_knowledge_article_summary.htm&release=264.0.0&type=5)**  
    Knowledge Article Summary, an Einstein for Service feature, uses generative AI to provide a concise, clear overview of a knowledge article's content. This feature automatically generates and shows the summary on the article's detail page, helping you quickly understand the core content of the article.
- **[Configure Automated Services on Knowledge Articles](https://help.salesforce.com/s/articleView?id=service.knowledge_configure_automated_services_on_knowledge_articles.htm&release=264.0.0&type=5)**  
    Build a seamless Self-Service experience by embedding automated actions, powered by the Unified Catalog and Flow, directly into your Experience Cloud knowledge articles. This guide walks you through the entire setup process.
- **[Agentic Portal Usage Limits and Licensing](https://help.salesforce.com/s/articleView?id=service.agentic_portal_usage_limits_and_licensing.htm&release=264.0.0&type=5)**  
    Review the supported editions and usage limits for AI features in Agentic Portals.