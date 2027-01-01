---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1601e93f8e19cdd2b9fea8ea6173a09676c7b12b48a0c60e1619d3c231890cc
title: Manage the Salesforce Integration with Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teams_int_manage_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teams_int_manage_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbaf11d5a3196f2c943637bdee0a4b8916dfa6ab1297e1ab88618dc0d231d446
description: As your reps use the integration with Teams, entries about their login attempts and OAuth sessions are made in Salesforce. User mappings are created so users stay logged in to Salesforce from within Teams. Use the Salesforce pages described in this section to view who has accessed the integration and to manage their access.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Manage the Salesforce Integration with Teams

As your reps use the integration with Teams, entries about their login attempts and OAuth sessions are made in Salesforce. User mappings are created so users stay logged in to Salesforce from within Teams. Use the Salesforce pages described in this section to view who has accessed the integration and to manage their access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud and Service Cloud in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[View Who Accessed the Integration with Teams](https://help.salesforce.com/s/articleView?id=sales.teams_int_manage_who_accessed.htm&release=264.0.0&type=5)**  
    Each time a user logs in to Salesforce from Microsoft Teams, their login attempt is added to the Login History page in Salesforce setup. Use the login history to monitor all login attempts from Teams to Salesforce.
- **[Manage User Access to the Integration with Teams](https://help.salesforce.com/s/articleView?id=sales.teams_int_manage_user_access_mgt.htm&release=264.0.0&type=5)**  
    The first time a user logs in to Salesforce from Teams, they’re prompted to accept access levels that the integration requests. These levels are required to send data securely between Salesforce and Teams. Accepting the levels creates a user mapping that you can manage in the Connected Apps Oauth Usage page in Salesforce setup.
- **[Troubleshoot Access to Salesforce from Microsoft Teams](https://help.salesforce.com/s/articleView?id=sales.teams_int_manage_troubleshoot_user_access.htm&release=264.0.0&type=5)**  
    Logging in to and authenticating with Salesforce requires that the integration with Teams is on and that users have the correct permissions. Review the potential reasons why Teams users can’t log in to Salesforce from within Teams.