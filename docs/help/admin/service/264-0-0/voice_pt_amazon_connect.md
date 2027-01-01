---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b749c39417dc8f92a90d88b1ad9dddf5d248f5ff32bba65879d49bcc0158047c
title: Create a Partner Amazon Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_pt_amazon_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_pt_amazon_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8d488ed182c88f1630355a216d6fb4042f8fc7182a1b8813994c2f03bcfa460
description: With Salesforce Voice with Partner Telephony from Amazon Connect (formerly Service Cloud Voice with Partner Telephony from Amazon Connect), you turn on Salesforce Voice and then integrate it with an Amazon Connect instance.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create a Partner Amazon Contact Center

With Salesforce Voice with Partner Telephony from Amazon Connect (formerly Service Cloud Voice with Partner Telephony from Amazon Connect), you turn on Salesforce Voice and then integrate it with an Amazon Connect instance.

### Required Editions

This article applies to:

- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

There are two ways to integrate Salesforce Voice with Amazon Connect.

- Integrate Voice with a new Amazon Connect instance. For the best end-to-end Voice experience and to ensure you always have the latest Voice features, integrate Voice with a new Amazon Connect instance.
- Integrate Voice with an existing Amazon Connect instance. If you already have an Amazon Connect instance or want to manage your own Amazon Web Services account, you can integrate Voice with your existing Amazon Connect instance.

Before you start, review the Voice prerequisites, limitations, and planning resources.

- **[Use a New Amazon Connect Instance](https://help.salesforce.com/s/articleView?id=service.voice_new_byoa.htm&release=264.0.0&type=5)**  
    Set up your Salesforce Voice (formerly Service Cloud Voice) contact center with a new Amazon Connect instance. Choose this option if you have an AWS Account and you want Salesforce to create an Amazon Connect instance for you in your existing AWS account. With this option, Salesforce creates and assumes an AWS IAM role on your behalf to integrate Voice with Amazon Connect.
- **[Use an Existing Amazon Connect Instance Integrated by Salesforce](https://help.salesforce.com/s/articleView?id=service.voice_existing_byoa_auto.htm&release=264.0.0&type=5)**  
    Set up your Salesforce Voice (formerly Service Cloud Voice) contact center with your existing Amazon Connect instance. Let Salesforce Help you integrate Voice with your existing Amazon Connect instance. Choose this option if you have an AWS account and an Amazon Connect instance you want to use with Voice.
- **[Use an Existing Amazon Connect Instance Integrated by You](https://help.salesforce.com/s/articleView?id=service.voice_existing_byoa.htm&release=264.0.0&type=5)**  
    You can manually integrate Voice with an existing Amazon Connect instance by importing the contact center definition XML file. Choose this option if you don’t want Salesforce to assume your AWS IAM role.

#### See Also

- [Choose Your Voice Telephony Model](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&release=264.0.0&type=5 "Voice comes in multiple flavors that vary based on telephony provider, setup process, and other characteristics. Compare them to decide which is the best option for your business.")