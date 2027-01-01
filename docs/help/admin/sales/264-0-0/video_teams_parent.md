---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dbc084a90fd2054c610226fd84591eabef2914a521648842db950ef7fb4ce38
title: Microsoft Teams Integration with Einstein Conversation Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/video_teams_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.video_teams_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52dc349efe19b9682549ae81eee4df7cd063a1ce34147c52b9f7d321a8658ae9
description: Enable Microsoft Teams video integration so reps can use it as a source in Einstein Conversation Insights. When integration is on, reps can record meetings and make them available to Salesforce.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Microsoft Teams Integration with Einstein Conversation Insights

Enable Microsoft Teams video integration so reps can use it as a source in Einstein Conversation Insights. When integration is on, reps can record meetings and make them available to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

Microsoft Teams support is limited to orgs under 30,000 users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Read All permission is required to give Einstein Conversation Insights access to Microsoft Teams call records. Access can’t be limited at this time due to Microsoft Teams limitations. As with other recording providers, only recordings made by authenticated ECI users are processed internally. Microsoft Teams recordings are left on Teams servers and only transcripts and insights processed by ECI are stored in Salesforce.

Microsoft Teams meetings created within the context of a channel are not supported. Channel meetings are saved to SharePoint and are not processed.

Only non-channel meetings stored in OneDrive are supported for processing by Einstein Conversation Insights. Users making calls should have access to OneDrive and their call recordings for processing to occur.

Einstein Conversation Insights uses the Microsoft Teams transcript API to retrieve the call transcripts used to identify speakers. When this API isn’t available, we use [Optimal Speaker Separation](https://help.salesforce.com/s/articleView?id=sales.ci_speaker_separation.htm&language=en_US) for the creation of transcripts and call insights. In this case, the transcripts identify speakers on the call as Speaker 1, Speaker 2, and so on. If this feature isn’t enabled, transcripts aren’t shown.

- **[Data Security for Microsoft Teams Integration with Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.video_teams_security.htm&release=264.0.0&type=5)**  
    Data security is a top priority, and Einstein Conversation Insights only processes call records made by authenticated Einstein Conversation Insights users. Meetings are processed by Einstein Conversation Insights only if they are recorded by an ECI user and include external participants based on domain name, or recorded meetings that include only a single internal ECI user.
- **[Configure Microsoft Teams Settings for Use with Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.video_teams_configure.htm&release=264.0.0&type=5)**  
    Prior to enabling Microsoft Teams integration, make sure your Teams settings are configured for optimal use with Einstein Conversation Insights.
- **[Turn On Microsoft Teams Integration](https://help.salesforce.com/s/articleView?id=sales.video_teams_setup_admin.htm&release=264.0.0&type=5)**  
    Turn on Microsoft Teams integration for your Salesforce org. Accept the terms of service and enable video integration.
- **[Connect Your Microsoft Teams Account](https://help.salesforce.com/s/articleView?id=sales.video_teams_setup_user.htm&release=264.0.0&type=5)**  
    When an admin turns on the Microsoft Teams integration, users with the correct permission see a banner inviting them to connect their Microsoft Teams accounts.