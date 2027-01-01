---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1703a8dfa256a384fe6c4fc996c057ae738de3049fa5f0cd8989af015c50dcc
title: Data Security for Microsoft Teams Integration with Einstein Conversation Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/video_teams_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.video_teams_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37f107eada92e6480ee0d81b4536d5152435377cc503f021443a030d61a23d0e
description: Data security is a top priority, and Einstein Conversation Insights only processes call records made by authenticated Einstein Conversation Insights users. Meetings are processed by Einstein Conversation Insights only if they are recorded by an ECI user and include external participants based on domain name, or recorded meetings that include only a single internal ECI user.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Data Security for Microsoft Teams Integration with Einstein Conversation Insights

Data security is a top priority, and Einstein Conversation Insights only processes call records made by authenticated Einstein Conversation Insights users. Meetings are processed by Einstein Conversation Insights only if they are recorded by an ECI user and include external participants based on domain name, or recorded meetings that include only a single internal ECI user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

For policies and information around security and data storage for ECI overall, see [Security and Data Storage for Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.ci_security.htm&type=5&language=en_US).

Microsoft Teams admin credentials are needed to [turn on video integration](https://help.salesforce.com/s/articleView?id=sales.video_teams_setup_admin.htm&language=en_US).

The Microsoft Teams integration with Salesforce utilizes the [OnlineMeeting](https://learn.microsoft.com/en-us/graph/api/onlinemeeting-get) and [OneDrive](https://learn.microsoft.com/en-us/graph/api/driveitem-get) APIs, including the following user-level authorization scopes:

- **Calendars.Read**: Enables access to the calendars of an ECI user.
- **email**: View users' email addresses.
- **Files.Read**: Enables access to the OneDrive folders of an ECI user to retrieve the latest recording files.
- **offline: access**: Maintain access to data you have given it access to.
- **OnlineMeetingArtifact.Read.All**: Provides access to participant metadata from the online meetings attended by an ECI user.
- **OnlineMeetings.Read**: Allows access to metadata of the online meetings attended by an ECI user.
- **OnlineMeetingTranscript.Read.All**: Provides access to transcripts from the online meetings attended by an ECI user.
- **openid**: Sign users in.
- **profile**: View user's basic profile.
- **User.Read**: Sign in and read user profile.

The Microsoft Teams integration also utilizes the following app-level authorization scopes:

- **CallRecords.ReadAll**: Allows access to the metadata of call records, and also access the recording data associated with call records if they were recorded.

For Microsoft Teams, these authorizations are required to give Einstein Conversation Insights access to recordings.

As with other recording providers, only call records made by authenticated ECI users are processed internally. Microsoft Teams recordings are left on Teams servers and only transcripts and insights processed by ECI are stored in Salesforce.