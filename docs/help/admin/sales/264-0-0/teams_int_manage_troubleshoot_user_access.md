---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5794dfb48a5aa9f7466c9a078c527bc7e959c124da4ef9cbdc9e23f862293e9
title: Troubleshoot Access to Salesforce from Microsoft Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teams_int_manage_troubleshoot_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teams_int_manage_troubleshoot_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce24213d9421eeda6b580642fd8b20278c08e7ca058deb8ae365bed9fe5ed969
description: Logging in to and authenticating with Salesforce requires that the integration with Teams is on and that users have the correct permissions. Review the potential reasons why Teams users can’t log in to Salesforce from within Teams.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Troubleshoot Access to Salesforce from Microsoft Teams

Logging in to and authenticating with Salesforce requires that the integration with Teams is on and that users have the correct permissions. Review the potential reasons why Teams users can’t log in to Salesforce from within Teams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud and Service Cloud in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

If a user receives an error logging in to Salesforce, verify that:

- Your org is running Enterprise, Performance, or Unlimited Editions, and that the Salesforce integration with Teams is enabled.
- The Teams user also has a Salesforce user account. Depending on your Teams policy settings, Teams users can install the Salesforce (Legacy) app on their own. However, users need a Salesforce user account and login credentials to preview and mention records.
- The user has the User for Teams Integration permission set assigned in Salesforce, which gives them access to the Salesforce features in Teams.
- The http://\*.salesforce-scrt.com site is listed on the cross-origin resource sharing (CORS) page in Salesforce setup. The listing specific to your org is added automatically when you enable the integration. If the listing is deleted but the integration is still enabled, users receive an error in Teams when trying to log in to Salesforce.
- Verify that the Salesforce integration with Microsoft Teams app is listed in the Connected App in Salesforce setup and that access isn’t blocked. If the app is deleted or blocked but integration is still enabled, users receive an error in Teams. The integration honors OAuth settings such as IP restrictions and session durations configured for the connected.

If a Teams user doesn’t see the Salesforce (Legacy) app as an option in Teams, work with the Teams administrator to verify that the app permission policies in Teams are set to allow access to the Salesforce (Legacy) app.