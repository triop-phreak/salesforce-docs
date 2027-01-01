---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 646f037f115faa09cac3563f103cb983f7ad0bf68076c5f381eeaccb39e9955e
title: Connect Google Workspace and Zoom to Momentum Capture By Using Global Authorization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_productivity_mci_global_auth_google_zoom.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_mci_global_auth_google_zoom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d18104217d3ea6db1b00a71b0c613881266ee2ea577f9bded6a94487dc8b53cd
description: Use global authorization to connect Momentum to Google Workspace and Zoom. Global authorization gives users fewer setup tasks and admins more control over the data connections needed to capture activity data. Previously, Momentum users needed to authorize individually to Google Workspace and Zoom.
products:
  - Cross Cloud
release: "264"
---
# Connect Google Workspace and Zoom to Momentum Capture By Using Global Authorization

Use global authorization to connect Momentum to Google Workspace and Zoom. Global authorization gives users fewer setup tasks and admins more control over the data connections needed to capture activity data. Previously, Momentum users needed to authorize individually to Google Workspace and Zoom.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the Agentforce for Sales add-on, and in Agentforce 1 Sales Edition.

**When:** This change is available as a staggered release in sandbox orgs starting December 16, 2026. It’s available as a staggered release in production orgs starting in January 2027.

**Who:** A global authorization connection to Google Workspace is available in Momentum Capture only when Einstein Activity Capture is turned off and there’s no prior use of Einstein Conversation Insights. Zoom global authorization is available to Momentum Capture with any connection to Google Workspace or Microsoft 365. Momentum Capture is available to users with a standard or premium Momentum Conversation Capture and Intelligence permission set.

**How:** To set up Momentum Capture with global authorization, see [Connect Google, Microsoft, and Zoom to Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_connect_activity_platform.htm&language=en_US).

To use global authorization with Google Workspace, select **Google Workspace Marketplace App** when you connect your activity platform. Then, complete the Momentum Capture setup.

![To set up with global authorization, select Google Workspace Marketplace App, then click Install App to download or open the app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/rn_sales_productivity_mci_global_auth_google.png)

To use global authorization with Zoom, select **Global Auth** when you select Zoom as a video provider.

![To set up with global authorization, select Global Auth, then click Connect Zoom to download or open the app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/rn_sales_productivity_mci_connect_global_auth_zoom.png)

If you set up Zoom with global authorization, we recommend that you log in to the Salesforce for Zoom marketplace app with a Zoom integration user who is assigned an Admin role in Zoom. Work with your Zoom admin to make sure that the integration user is set up correctly and to get the login credentials.

#### See Also

- [_Salesforce Help:_ Connect Google, Microsoft, and Zoom to Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_connect_activity_platform.htm&language=en_US)
- [_Salesforce Help:_ Understand the Momentum Event Sync and Email Capture Settings](https://help.salesforce.com/s/articleView?id=sales.mci_data_capture_settings.htm&language=en_US)