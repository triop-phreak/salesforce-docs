---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24e068cd6306ed70f837a03db3b8f7b6919c0b9d32a921d1d14fa49df7fac74c
title: Referral Activity Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_program_config_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e80d749d6a588ee4148d4e08c854ee75e7a72e44e5414bad8868c42e4dc8da5d
description: The activities of advocates and their referred friends are tracked in a referral program. Rewards are automatically provided to advocates and their referred friends when reward-eligible activities are completed. You can use a Business API or a flow action to create records that track the activities of advocates and their referred friends.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Referral Activity Tracking

The activities of advocates and their referred friends are tracked in a referral program. Rewards are automatically provided to advocates and their referred friends when reward-eligible activities are completed. You can use a Business API or a flow action to create records that track the activities of advocates and their referred friends.

- **[How Activities are Tracked in Referral Marketing](https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_activities_explain.htm&release=264.0.0&type=5)**  
    A referral promotion must track activities that advocates and their referred friends complete through the promotion's stages. For activities in each stage, a set of records is created or updated, and emails are sent to either the advocates or their referred friends.
- **[Referral Event Business API](https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_activities_api.htm&release=264.0.0&type=5)**  
    Use the Referral Event Business API to create tracking records for referral activities that advocates and their referred friends complete during the last three stages of promotions. The API also automates the issuing of rewards after advocates and their referred friends complete eligible activities. For each activity, a transaction journal is created and other records are created or updated. Integrate the API with any site or external website where advocates and their referred friends perform the activities. For example, you can integrate the API with your ecommerce site, point of sale (POS), or customer portal.
- **[Referral Event Action](https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_activities_action.htm&release=264.0.0&type=5)**  
    Use the Process Referral Event action in Flow Builder to create tracking records for referral activities that advocates and their referred friends complete during the last three stages of promotions. The action also automates the issuing of rewards after advocates and their referred friends complete eligible activities. For each activity, a transaction journal is created and other records are created or updated. Use the additional elements in Flow Builder to decide the eligibility criteria for referral activities. You can also add follow-up actions after the Process Referral action.
- **[Orchestration of Extended Rewards](https://help.salesforce.com/s/articleView?id=mktg.referral_extended_rewards_processing.htm&release=264.0.0&type=5)**  
    Use extended rewards to gain precise control over your referral programs. Dynamically adjust reward values, control when extended rewards are issued, and communicate them clearly with customers. Gain granular control over the events that trigger rewards. With extended rewards, you can integrate with external platforms to deliver a wider range of rewards. After you activate a referral program with extended rewards, understand how they are processed and connected with external systems.
- **[Referral Activity Tracking Without Person Account](https://help.salesforce.com/s/articleView?id=mktg.referral_activities_without_person_account.htm&release=264.0.0&type=5)**  
    When you don’t have person accounts enabled in your org, the process of tracking activities differs from the standard procedure.