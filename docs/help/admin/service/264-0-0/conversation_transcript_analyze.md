---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2db8a8a70488b7f7a1a49f0503850ee59fc1122fe9496c48a1227dbb0a6ed770
title: Analyze Conversation Transcript Data in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/conversation_transcript_analyze.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.conversation_transcript_analyze.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49a553ef74d45b9e5a83a0fd49d0c2ac5d6036794f1ea9c738e6a3e3b7e284d7
description: To review and analyze conversation data, use Data 360 to access transcripts from enhanced Messaging channels, voice calls, and Unified Messaging. Analyze transcripts with reports and dashboards in Data 360, zoom in to your data with Data Cloud API, and search for specific information by using Salesforce Object Query Language (SOQL) queries.
products:
  - Service Cloud
release: "264"
---
# Analyze Conversation Transcript Data in Data 360

To review and analyze conversation data, use Data 360 to access transcripts from enhanced Messaging channels, voice calls, and Unified Messaging. Analyze transcripts with reports and dashboards in Data 360, zoom in to your data with Data Cloud API, and search for specific information by using Salesforce Object Query Language (SOQL) queries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This article applies to: Enterprise and Unlimited editions with Enhanced Messaging, Voice, or Unified Messaging</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note As of July 1, 2026, the [Analyze Conversation Transcript Data](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_analyze.htm&type=5&language=en_US) feature ingests enhanced messaging, voice call, and unified messaging transcripts into Data 360 on any schedule without consuming credits. The credit pause applies only to transcript data ingested with the out-of-the-box Analyze Conversation Transcript Data functionality.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important

- This feature isn't supported in Government Cloud.
- This feature doesn't work if you migrate a Data 360-enabled org to another Point of Delivery (Pod).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note

As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

To share transcript data with Data 360, enable transcript access in Setup.

1. [Turn On Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
2. [Create Data 360 users and assign permissions](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&language=en_US).
3. [Verify that the Salesforce Standard Data Model package](https://help.salesforce.com/s/articleView?id=ind.cg_data_cloud_verify_ssot.htm&language=en_US) is installed. This package gets automatically installed when Data 360 is provisioned for your org. If you don’t find this package, contact customer support.
4. [Install the Service Cloud Data Kit package](https://help.salesforce.com/s/articleView?id=data.c360_a_install_standard_data_bundles_powered_by_data_kits.htm&language=en_US). This package ‌is used for creating data streams.
5. Enable Data Governance [permissions](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_dc_obj_access.htm&type=5&language=en_US) for Conversation Transcript objects.
6. Ensure that you have the [Data 360 reporting](https://help.salesforce.com/s/articleView?id=data.rd_dc_reports_dashboards_create_standard_reports.htm&language=en_US) permissions. For help getting the required permissions assigned, contact Salesforce Support.

![installed\_packages](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/data/installed_packages.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip To check whether a package is installed, go to the Installed Packages page in Setup.

Data 360 uses the default data space to house the conversation transcripts. After you enable transcript access, all users with access to the default data space can access the conversation transcripts.

- **[Create Data Streams for Conversation Transcripts](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_data_streams.htm&release=264.0.0&type=5)**  
    To analyze conversation transcripts, it’s important that you have conversation-related data in Data 360. To import this data, you can create data streams using Conversation, Conversation Participant, Participant, Messaging Session, Voice Call, Conversation Entry, and Related Records objects. Methods below describe how you can access these objects to get conversation-related data and create data streams.
- **[Enable Data Governance Permissions for Conversation Transcript Objects](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_dc_obj_access.htm&release=264.0.0&type=5)**  
    To customize access to Data 360 objects used in conversation transcripts, grant object access according to your chosen Data Governance policy.
- **[Analyze Conversation Transcripts Using Data 360 Reports](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_reports.htm&release=264.0.0&type=5)**  
    To analyze conversation transcripts, leverage Data 360 reporting.
- **[Access Conversation Transcripts via a Companion Org](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_share_1.htm&release=264.0.0&type=5)**  
    You can use Data 360 to access conversation transcripts from enhanced messaging channels, voice calls, and unified messaging. Create reports to learn from transcripts, zoom into your data with the Data Cloud API, and analyze your data using SOQL queries. Use this task to access conversation transcripts via a companion org that is connected to a home org with Data Cloud. You can also associate created Data Streams with any data space, not just the default one.
- **[Analyze Conversation Transcripts Using Data 360 Public APIs](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_api.htm&release=264.0.0&type=5)**  
    As an alternative to Data 360 reports, analyze conversation transcripts using Data 360 public APIs. We’ve provided sample API requests and responses to help you get started.

#### See Also

- [Get Started with Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm&type=5&language=en_US)
- [Learn About Data Analysis](https://help.salesforce.com/s/articleView?id=data.c360_a_business_intelligence_analytics.htm&type=5&language=en_US)
- [Trailhead: Install a Data Kit](https://trailhead.salesforce.com/content/learn/modules/packaging-and-data-kits-in-salesforce-cdp/create-and-install-a-data-kit)
- [Video: Data Kit Installation](https://www.youtube.com/watch?v=S8kwp4jyUPU)