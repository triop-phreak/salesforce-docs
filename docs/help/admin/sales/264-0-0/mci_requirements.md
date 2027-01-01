---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5237e656f6ba157b4071b02f75915b8ce8c6ef78b385735a7af87295c4810221
title: Requirements and Considerations for Momentum
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6170c79efe7d4c58043204226c792de7e00c047c5959eca154a6e371be5193aa
description: Before you set up Momentum, confirm that your org has the required external accounts and Salesforce features, and check whether any incompatible features are turned on. Momentum requires Google Workspace™ or Microsoft 365™, Data 360, and Einstein Generative AI. Momentum isn’t compatible with Einstein Conversation Insights or Lightning Sync. Momentum and Einstein Activity Capture can be turned on at the same time only if your activity platform connects to Salesforce through user authorization.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Requirements and Considerations for Momentum

Before you set up Momentum, confirm that your org has the required external accounts and Salesforce features, and check whether any incompatible features are turned on. Momentum requires Google Workspace™ or Microsoft 365™, Data 360, and Einstein Generative AI. Momentum isn’t compatible with Einstein Conversation Insights or Lightning Sync. Momentum and Einstein Activity Capture can be turned on at the same time only if your activity platform connects to Salesforce through user authorization.

## Supported Activity Platforms and Authorization Types

Momentum Capture requires a connection to either Google or Microsoft as the activity provider to sync calendar events, capture email messages, and record video calls. To record video calls with Momentum automatically, your calendar must be connected and sync to Salesforce.

Momentum supports user-level authorization account connections for both Google and Microsoft, and global authorization for Google Workspace. If you use only Momentum with Google Workspace, we recommend global authorization. When you set up with user authorization, every user grants Salesforce access to their individual Google or Microsoft account before they can capture data and access Momentum features. You can't mix authorization types or activity platforms between Einstein Activity Capture and Momentum. For example, you can't connect to Einstein Activity Capture with user-level authorization and Momentum with global authorization.

To use Momentum and Einstein Activity Capture in the same org, connect your activity provider with user-level authorization. Global authorization is supported only for Google Workspace, and only when Einstein Activity Capture is turned off.

  
| Activity Provider and Authorization Type | Momentum Use with Einstein Activity Capture | Momentum Only |
| --- | --- | --- |
| Microsoft, global authorization | Not supported | Not supported |
| Microsoft, user-level authorization | Supported | Supported |
| Google, global authorization | Supported only if you turn off Einstein Activity Capture | Supported |
| Google, user-level authorization | Supported | Supported |

## Limited Compatibility with Other Data Capture Features

Momentum isn’t compatible with Einstein Conversation Insights or Lightning Sync. Momentum and Einstein Activity Capture can run in the same org only with user-level authorization. Before you set up Momentum, review the details for each feature.

- [Usage with Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.mci_eci_usage.htm&release=264.0.0&type=5 "Momentum is an independent video call capture tool, and is incompatible with Einstein Conversation Insights (ECI).")
- [Turn Off Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.mci_lightning_sync_usage.htm&release=264.0.0&type=5 "Momentum is incompatible with Lightning Sync. Because Salesforce uses the same infrastructure to sync events in both Momentum and Lightning sync, they can’t operate simultaneously. If Lightning Sync is enabled in your org, turn off and delete it before using Momentum. This process deletes all Lightning Sync configurations and data. It can take a few minutes and up to several hours to complete. When the process is completed, you can set up Momentum.")
- [Understand the Differences Between Einstein Activity Capture and Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_whats_different_from_eac.htm&release=264.0.0&type=5 "Move some users to Momentum without turning off Einstein Activity Capture, but first review the differences and share information with users so they know what to expect. Einstein Activity Capture and Momentum both sync events and capture email, but they aren’t identical. When users move to Momentum, data capture pauses until they reconnect their Google or Microsoft account to Salesforce. Also, some Einstein Activity Capture features aren’t available in Momentum.")

## Required Salesforce Features

If [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US) isn’t already enabled, Momentum turns it on during the setup process. If you turn off Einstein Generative AI, the Momentum features and products relying on Momentum data aren’t guaranteed to perform as expected.

Momentum uses [Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&type=5&language=en_US) to store and process video call data transcripts, recordings, and metadata. Before you turn on Momentum, set up Data 360. Data transformations and calculated insights might result in Data 360 consumption-based billing. If you use Data 360 independently or with other Salesforce features, standard Data 360 pricing and billing apply for those products and services. See [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US).

## Call Processing Allocation

Each Momentum user license includes up to 120 processed hours per year, depending on your license type. Hours are prorated for your contract length. The total number of allocated hours is determined by the total number of licenses. For example, if you have 10 licenses each with 120 hours, your org has a total of 1,200 hours allocated for video call processing. Unused hours expire at the end of your contract and don't roll over.

## Language Limitations

- Google Meet supports transcription in English, French, German, Italian, Korean, Portuguese, and Spanish. For the most up-to-date list of supported languages, visit [Google Meet Help](https://support.google.com/meet/answer/12849897).
- Zoom Meetings for video calls supports audio transcription in more than 12 languages, including English, Spanish, French, German, Italian, and Chinese (Simplified). For a full list of supported languages, visit [Zoom Support](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064927#h_47258300231281709697709599).

## Region and Cloud Limitations

Government Cloud isn’t supported.

- **[Understand the Differences Between Einstein Activity Capture and Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_whats_different_from_eac.htm&release=264.0.0&type=5)**  
    Move some users to Momentum without turning off Einstein Activity Capture, but first review the differences and share information with users so they know what to expect. Einstein Activity Capture and Momentum both sync events and capture email, but they aren’t identical. When users move to Momentum, data capture pauses until they reconnect their Google or Microsoft account to Salesforce. Also, some Einstein Activity Capture features aren’t available in Momentum.