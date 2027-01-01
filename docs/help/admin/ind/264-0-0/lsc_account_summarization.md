---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 426a7de0501b988133232a9fa7c04bb06ef2f4add8695b44718a8655e0810167
title: Account Summarization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_summarization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dee722ed93d6c9d840ec93c58b272bce3c139ae1862227f00ed17826f10ffd5
description: Prepare for more efficient and smoother customer interactions with the highly customizable Account Summarization solution. Help users save the time that’s lost while switching between tabs to find the latest and most relevant information about an account before any customer interaction. Provide contextual information about provider accounts in a territory, including key account details and updates made to the account and the account’s related records since the user’s last interaction with the account. Help users access account summaries on the web and on mobile devices, even when the user is offline.
products:
  - Life Sciences
release: "264"
---
# Account Summarization

Prepare for more efficient and smoother customer interactions with the highly customizable Account Summarization solution. Help users save the time that’s lost while switching between tabs to find the latest and most relevant information about an account before any customer interaction. Provide contextual information about provider accounts in a territory, including key account details and updates made to the account and the account’s related records since the user’s last interaction with the account. Help users access account summaries on the web and on mobile devices, even when the user is offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Account Summarization uses LLM tokens to generate summaries. Make sure you account for token usage and associated costs.

Generate separate summaries for different profiles by configuring profile-specific graphs in the admin console. Customize and extend the Account Summarization solution to generate summaries of objects and records of your choice.

- **[Permissions and Admin Settings for Account Summarization](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_enable_permissions.htm&release=264.0.0&type=5)**  
    Make sure your admins and users have the right permissions and licenses to access the Account Summarization solution. Enable the admin settings that grant access to Einstein Generative AI and Cross-Object Field History settings.
- **[Account Summarization Data Setup](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_data_setup.htm&release=264.0.0&type=5)**  
    Account Summarization relies on data set up in your org. Review these prerequisites before setting up Account Summarization.
- **[Account Summarization Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_workflow.htm&release=264.0.0&type=5)**  
    Account Summarization helps sales reps stay informed and prepared for provider visits with agent-generated summaries of the latest changes that have taken place in account since the user’s last interaction with the account. The agent-generated summaries are available on both on the web and in the mobile, and supports both online and offline viewing in the mobile.
- **[Configure History Tracking for Account Summarization](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_configure_history_tracking_for_fields.htm&release=264.0.0&type=5)**  
    Account Summarization informs sales reps of the latest changes in a provider account since their last interaction. Choose which fields to include in the information summary.
- **[Create a Cross-Object Graph for Account Summarization](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_define_cross_object_graphs.htm&release=264.0.0&type=5)**  
    A cross-object graph represents a set of objects and the relationship between the objects. In Account Summarization, the Account object is the root node in the graph. The Account Summarization graph template references the objects related to the provider's account. You can configure graphs for different profiles by customizing the related objects and fields. You can also create a graph from scratch.
- **[Assign a Cross-Object Graphs to an Org or Profile](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_set_up_cross_object_graphs.htm&release=264.0.0&type=5)**  
    Choose the cross-object graph that’s relevant for performing account summaries, and configure the graph for the org or for a specific profile.
- **[Account Summarization Customizations](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_customizations.htm&release=264.0.0&type=5)**  
    Achieve more personalized solutions that cater to the unique needs of your organization by customizing each component of the Account Summarization capability.