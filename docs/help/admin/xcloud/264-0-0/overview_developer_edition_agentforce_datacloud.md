---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79c5a9ff8d0b69c91bb224654c0648704817079618f507adaf7df95d783c9f27
title: Get Started with Developer Edition with Agentforce and Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/overview_developer_edition_agentforce_datacloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.overview_developer_edition_agentforce_datacloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64acbfb99a06c661742a492a712938b4bc0e99fa4306928550dcf58713ce6777
description: Developer Edition with Agentforce and Data Cloud offers the same allocations as Developer Edition (Legacy). It has certain limits and guidelines for large language model (LLM) generation requests and Data Cloud usage. To use Agentforce and Data Cloud in a Developer Edition, follow a few quick steps to set up these features in the org.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Started with Developer Edition with Agentforce and Data Cloud

Developer Edition with Agentforce and Data Cloud offers the same allocations as Developer Edition (Legacy). It has certain limits and guidelines for large language model (LLM) generation requests and Data Cloud usage. To use Agentforce and Data Cloud in a Developer Edition, follow a few quick steps to set up these features in the org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition</td></tr></tbody></table>

When you use Agentforce in a Developer Edition, you’re limited to 150 LLM generation requests per hour. For limits and guidelines specific to Data Cloud, see [Developer Edition Limits and Guidelines for Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines_dev_ed.htm&type=5&language=en_US). For allocations, see [Salesforce Developer Edition Allocations](https://help.salesforce.com/s/articleView?id=xcloud.overview_limits_developer.htm&type=5&language=en_US).

To create an agent, set up Data Cloud, Einstein Generative AI, and Agentforce in your Developer Edition.

1. Set up Data Cloud.
    
    See [Turn On Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US).
2. Turn on Einstein Generative AI.
    
    Follow step 2 in [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).
3. Turn on Agentforce.
    
    See [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5&language=en_US).
4. Create an agent.
    
    Try one of the options in [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&type=5&language=en_US).

To set up your Developer Edition, Salesforce created a default user with System Administrator privileges. We recommend that you disable this user in your Developer Edition so that the only system administrator is you. See [Disable the Default System Admin in a Developer Edition with Agentforce and Data Cloud](https://help.salesforce.com/s/articleView?id=xcloud.overview_developer_edition_agentforce_datacloud_disable_default_admin.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note **Termination**

Section 10.3(ii) of the Main Services Agreement—Developer Services is replaced in its entirety with the following: “upon notice to You if Your Basic Developer Services have not been accessed by a User for forty-five (45) days.”

**Artificial Intelligence**

Salesforce will not use Your Data to train generative AI models unless You provide affirmative opt-in consent. Salesforce may access Your Data submitted to generative AI features for the following purposes, and You instruct Salesforce to process Your Data for such purposes:

- to train predictive AI models for use by the services and features to which You have access;
- to improve the services and features to which You have access;
- to conduct research and development of services and features to which You will have access without additional cost; and
- as otherwise provided in the Developer Documentation.

You retain all ownership of your data, and Salesforce retains all ownership in and to any global predictive AI models and improvements of its services and features.

Due to the nature of generative AI, the output that it generates may be unpredictable, and may include inaccurate or harmful responses. You are solely responsible for reviewing any generative AI output. Any generative AI output is Your Data, and You assume all responsibility for such output, including ensuring its accuracy, safety, and compliance with applicable laws and third-party acceptable use policies.

**Usage**

You understand that the above limits may be contractual in nature and therefore agree to strictly review use of the Developer Edition org and its features and enforce such limitations. Salesforce may review use of the Developer Edition org at any time through the services and if you exceed these limits, reserves the right to disable functionality in your Developer Edition org.

- **[Disable the Default System Admin in a Developer Edition with Agentforce and Data Cloud](https://help.salesforce.com/s/articleView?id=xcloud.basics_dev_ed_agentforce_dc_disable_default_admin.htm&release=264.0.0&type=5)**  
    To set up your Developer Edition (DE) org, Salesforce created a default user with System Administrator privileges. To help keep the data in your DE org secure, we recommend that you disable this user so that the only system admin is you.