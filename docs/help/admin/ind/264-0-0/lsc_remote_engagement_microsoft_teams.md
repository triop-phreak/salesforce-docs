---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73427df08d2bd1f6cb9fac9e13d40cd1447ccc689a29fb83c5ca6cfc020b770f
title: Set Up Microsoft Teams for Remote Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_microsoft_teams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_microsoft_teams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f1cbba3f4bd6cb58a498a083460b47232b8cc13f72ab7a5a6f0fd2faa393e24
description: Use Microsoft Teams as the collaboration platform for remote engagement sessions. Sales reps planned visits in Life Sciences Customer Engagement to generate Microsoft Teams meeting links and send email invitations and calendar events. To reduce friction and align with organizational requirements, healthcare professionals (HCPs) join remote sessions by using their existing Microsoft Teams accounts.
products:
  - Life Sciences
release: "264"
---
# Set Up Microsoft Teams for Remote Engagement

Use Microsoft Teams as the collaboration platform for remote engagement sessions. Sales reps planned visits in Life Sciences Customer Engagement to generate Microsoft Teams meeting links and send email invitations and calendar events. To reduce friction and align with organizational requirements, healthcare professionals (HCPs) join remote sessions by using their existing Microsoft Teams accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

You use your own Microsoft Teams tenant and licenses for remote engagement to keep governance and security policies under your control. From Setup, configure named and external credentials so that field users can connect Microsoft Teams and Life Sciences Customer Engagement. In the Admin Console, manage access to Microsoft Teams for remote engagement and define how HCPs receive email invitations.

To conduct remote visits, field users download the Microsoft Teams mobile app and authenticate to Microsoft Teams. Starting a session from the Visit Engagement page opens the meeting directly in Microsoft Teams.

During remote sessions, field users can share their screens in Microsoft Teams and then return to Life Sciences Customer Engagement to present approved content from the presentation player. Life Sciences Customer Engagement captures account-level visit details and presentation metrics about the content shared. System logs help you troubleshoot issues with link generation, authentication, and so on.

- **[Configure Credentials for Remote Engagement with Microsoft Teams](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_microsoft_teams_credentials.htm&release=264.0.0&type=5)**  
    The Life Sciences Customer Engagement managed package includes the named and external credentials that support remote engagement with Microsoft Teams. To complete the setup, register an application in Microsoft Azure. Then, use the Microsoft Azure app details to update the named credential configuration in your Salesforce org. The named credential configuration enables secure authentication between Salesforce and Microsoft Teams and allows Life Sciences Customer Engagement to create and start Microsoft Teams meetings on behalf of users.
- **[Configure Remote Engagement Settings for Microsoft Teams](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_microsoft_teams_settings.htm&release=264.0.0&type=5)**  
    To enable field users to conduct remote engagement sessions with Microsoft Teams, configure settings in the Admin Console. Remote visit settings define how users schedule sessions. Invitation settings control how healthcare professionals (HCPs) receive meeting invitations and calendar events.
- **[Meeting Invitations for Remote Engagement with Microsoft Teams](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_microsoft_teams_emails.htm&release=264.0.0&type=5)**  
    When you use Microsoft Teams as the service provider for remote engagement sessions, healthcare professionals (HCPs) receive meeting invitations and calendar events based on the visit lifecycle and the invitation delivery method. Review how different scenarios can impact email delivery and calendar events to make sure that HCPs have the correct meeting information.

#### See Also

- [Host Virtual Meetings with Your Customers](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_use_remote_engagement.htm&release=264.0.0&type=5 "Run professional and efficient remote engagement sessions by managing participants and sharing your screen for interactive presentations. Schedule remote visits from the calendar with unique room IDs, passcodes, and meeting links. Send invitation emails to provide secure and easy access for all participants.")
- [Authenticate to Microsoft Teams to Conduct Remote Visits](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_microsoft_teams_authenticate.htm&release=264.0.0&type=5 "To plan and conduct remote engagement sessions, open a connection between Salesforce and Microsoft Teams. You authenticate only one time, and the connection with Microsoft Teams remains active until you revoke access.")