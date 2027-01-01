---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34fcdf918364dfde1fd71a14a43340287acdc9f976b0cf7bd819002750c12aec
title: Prerequisites for Setting Up Integrated Onboarding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_review_considerations_for_onboarding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_review_considerations_for_onboarding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aad7feeb9650ab7c7fb3c357c64b16bc7b256ffc0c6d4bcbd9cc1200b9aec871
description: Before setting up your Salesforce org for integrated onboarding and starting to work with the sample app for onboarding, review these considerations.
products:
  - Financial Services
release: "264"
---
# Prerequisites for Setting Up Integrated Onboarding

Before setting up your Salesforce org for integrated onboarding and starting to work with the sample app for onboarding, review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

- The sample app is designed to give you a head start on building your own onboarding experience. It includes sample templates that you can customize to fit your needs. The sample templates work in a specific flow and depend on how you’ve set up your org to onboard applicants.
- Make sure to turn on Discovery Framework in your Salesforce org. See [Discovery Framework and Assessments Prerequisites](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prerequisites.htm&type=5&language=en_US).
- Make sure to turn on Import or Export in your Salesforce org. See [Import Questions](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_questions_import.htm&type=5&language=en_US).
- Make sure you turn on the Know Your Customer setting. See [Enable Know Your Customer](https://help.salesforce.com/s/articleView?id=ind.fsc_kyc_enable_kyc.htm&language=en_US).
- Omnistudio Metadata setting is turned on.
- Managed Package Runtime setting is turned off in the Omnistudio packages for Winter ’23 and later.
- Optionally, enable Enhanced Runtime Performance to improve Omnistudio component runtime performance through direct communication with the Salesforce Platform. See [Enable Enhanced Runtime Performance of Components](https://help.salesforce.com/s/articleView?id=xcloud.os_setting_runtime_perf.htm&language=en_US)
- To get the most out of the sample app, it helps to have a good understanding of Discovery Framework, Integration Definitions, Omniscripts, Integration Procedures, Invocable Actions, Flows, Approval Processes, and Queues.