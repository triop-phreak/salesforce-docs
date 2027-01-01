---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 271d4f380279bbc022afbf386f2c62b24d1c82308573a0f206a129a377eecd37
title: Account Summarization Data Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_summarization_data_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_data_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88ef5049acc0e665d754c63920e8c9549fd3ce0d64c09eb0e4df51cd30a9d59e
description: Account Summarization relies on data set up in your org. Review these prerequisites before setting up Account Summarization.
products:
  - Life Sciences
release: "264"
---
# Account Summarization Data Setup

Account Summarization relies on data set up in your org. Review these prerequisites before setting up Account Summarization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- Make sure you’re assigned the Life Sciences Commercial Admin permission set.
- Configure [territory models and activate the models](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.").
- [Assign users and accounts to territories](https://help.salesforce.com/s/articleView?id=sales.tm2_assign_users_to_territories.htm&type=5&language=en_US).
- Set up data in the Account object and in these related objects.
    - Accreditation
    - Award
    - Party Publication
    - Healthcare Provider Specialty
    - Provider Visit Request Sample
    - Contact Point Address
    - Provider Account Territory Info
    - Provider Affiliation
    - Provider Visit Product Detailing
    - Provider Visit Detail Product Message
    - Provider Activity Goal
    - Inquiry
    - Inquiry Question
- If you’re adding other objects to the graph, make sure that you have access to the objects and set up the data.
- Configure the Provider Summary Lightning App Builder component to enable history tracking for the fields that you want to include in the information summary.
- To provide offline access to account summaries in the mobile app, create [the object metadata cache configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.") for the Provider Account Territory Summary object.

#### See Also

- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.")
- [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.")
- [Track Object Field History](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history_for_standard_objects.htm&type=5&language=en_US)