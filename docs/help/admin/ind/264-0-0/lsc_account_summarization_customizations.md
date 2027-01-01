---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99d2dd3aa61615dec6c5ba96543e177368145a6c2844f4eb3f699e097e60a4bb
title: Account Summarization Customizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_summarization_customizations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_customizations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8cceab9ea081ebffa7c386f8886c9ba8d9e5913f5917701dfa13e1850375393
description: Achieve more personalized solutions that cater to the unique needs of your organization by customizing each component of the Account Summarization capability.
products:
  - Life Sciences
release: "264"
---
# Account Summarization Customizations

Achieve more personalized solutions that cater to the unique needs of your organization by customizing each component of the Account Summarization capability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Here’s a list of the various ways in which each of the Account Summarization components can be customized and configured to suit your unique needs.

- Create different relationship graphs for different profiles, or create custom graphs to capture additional information. You can add any object to the cross-object graph, but the object must have a direct or indirect lookup to the Account object. You can add a maximum of three levels of relationships in the graph, and up to five nodes at each level in the graph. By default, you create different graph definitions for different profiles, so that the summaries are tailor-made for each persona’s unique business needs. For example, to create separate summaries for key account managers and medical science liaison, configure two different cross-object graphs and associate the relevant graph with the target profile. You can further customize the graph definitions to create cross-object graphs for specific purposes, such as a graph with a set of objects and fields that are configured only for summaries of key information without the details of the changed information.
- Create custom batch jobs to summarize account records for a subset of accounts, determined by condition logic. You can add filter conditions based on the account’s standard fields, such as account type, or including custom fields representing the category, tier, or segment that the account belongs to. For example, you can choose to generate summaries in bulk only for premium accounts.
- The Account Summarization solution uses the flexible Generate Provider Account Territory Summary flow that can be customized to fetch data from multiple graphs and feed the data into multiple prompt templates, based on your requirements.
- Create a custom prompt template based on the default template, and add custom instructions to categorize the data. Make sure you display the prompt output in the following format.
    
    ```
    {"keyInfo": [{"sectionName": "","sectionData": [{"data": ""}]}],"changeInfo": [{"sectionName": "","sectionData": [{"data": ""}]}]} 
    ```

The highly configurable solution can be customized in multiple ways using various components, such as with custom graphs, flows, batch jobs, prompts, invocable actions, and context definitions.

- **[Customize How and When an Account Summary is Generated](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_customize_autolaunched_flow.htm&release=264.0.0&type=5)**  
    Customize the Generate Provider Account Territory Summary flow to fetch records of objects other than the Account object. Choose when to capture summary changes.
- **[Customize the Batch Job for Summarizing Provider Accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_custom_batch_job.htm&release=264.0.0&type=5)**  
    The Summarize Provider Accounts batch job summarizes the active provider accounts in bulk at regular intervals. Customize the batch size, criteria, and retry count and interval.
- **[Customize When to Run a Summarization Batch Job](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_schedule_batch_jobs.htm&release=264.0.0&type=5)**  
    Choose when and how often to perform summarizations by customizing the Run Account Summarization Batch Job flow.
- **[Create a Custom Prompt Template for Account Summarization](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_custom_prompt_template.htm&release=264.0.0&type=5)**  
    Configure a custom prompt template to modify the summarization guidelines, add input data, and update the categorization details. When you modify the objects and fields in the cross-object graph, you must update the prompt to summarize the details of the objects and fields you added.