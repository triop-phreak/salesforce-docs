---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db5ca466fdbf6c2480a786aabcffe6bc2ce467d41370a0566fe0cd542ace40a8
title: Salesforce Apps for Slack Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f95c564fb535c29d37f69251275ed91d4a861617a4fe1d63e2b7ec69644253c9
description: Learn about limitations in the Salesforce apps for Slack.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Salesforce Apps for Slack Limitations

Learn about limitations in the Salesforce apps for Slack.

Salesforce for Slack apps currently include these limitations.

## Compact Layout for Record Views

Salesforce records that are displayed in Slack using the legacy dynamic layout are subject to Slack’s block limit, which is 100 blocks in a modal. If a record is too large to be displayed or edited in a Slack modal, some fields aren’t shown. In this case, you’re prompted to view or edit the record in Salesforce. This prompt is contingent on whether the component is used within the sales app, service app, or another third-party view. For the best results, create your own Slack record layout if the issue persists.

## Label Localization

Labels that are provided by the Slack client always use your Slack’s language setting. These labels aren’t localized if your Slack and Salesforce locales are different. For example, these labels are provided by Slack and they’re displayed based on your Slack’s language setting.

- **(optional)** label on an optional input field
- **Press 'enter' to submit** label for the hint text that appears below an input field
- **Close** button label on a modal

To ensure that your labels are localized correctly, change your Slack language to match the Salesforce language. Additionally, some labels continue to be displayed in English only during the beta release.

## Blackjack Not Supported

At this time, Salesforce for Slack isn’t certified with the Federal Risk and Authorization Management Program (FedRAMP) or the Health Insurance Portability and Accountability Act of 1996 (HIPAA). Salesforce for Slack can’t be used within Blackjack. For additional information, refer to [Compliance Engineered in the Cloud](https://compliance.salesforce.com/en/fedramp-high).

## Object-Level Support for Slack Record Layouts

Notes, Tasks, Events, and the creation of Swarms aren’t supported in Slack Record Layouts. To learn more, see [Object-Level Support for Slack Record Layouts](https://help.salesforce.com/s/articleView?id=slack_apps_digital_hq_object_support.htm&language=en_US).