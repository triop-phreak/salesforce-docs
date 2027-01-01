---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 156fc5f80f4fae4dc2350ac43e8fb709871159fab1da78f47956b19b2ceef16b
title: Set Up a Login Flow and Connect to Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_login_flow_associate.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_login_flow_associate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3e28f3d839a9c6e693bae81fe631a6c76e8642c2089ddfbcfd13a541c322748
description: After you create a flow using Flow Builder or Visualforce, designate it as a login flow and associate it with a user profile. When a user with an associated profile logs in, they go through the login flow.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Set Up a Login Flow and Connect to Profiles

After you create a flow using Flow Builder or Visualforce, designate it as a login flow and associate it with a user profile. When a user with an associated profile logs in, they go through the login flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="security_login_flow_associate__FireflyEdition_noExperience"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="security_login_flow_associate__FireflyEdition_noExperience_ph"><a name="security_login_flow_associate__FireflyEdition_noExperience_ph"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

When associating login flows with user profiles, keep these things in mind.

- For flows built with Flow Builder, you must [activate the flow](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_activate.htm&type=5&language=en_US) before you can associate it with a profile.
- Don’t associate a login flow with your administrator profile until you’re sure that the login flow works properly. Otherwise, if it fails, you can’t log in to your org.
- If you created a login flow with Visualforce, make sure that the associated profile has access to the Visualforce Page.
- When an admin [logs in as another user](https://help.salesforce.com/s/articleView?id=xcloud.logging_in_as_another_user.htm&release=264.0.0&type=5 "To help troubleshoot user issues, admins can log in to a Salesforce org or Experience Cloud site as the employee user experiencing the problem. Depending on your org settings, the individual user can be prompted to grant login access to an admin."), the admin isn’t subject to any login flows.

To associate a login flow with a user profile, take these steps.

1. From Setup, in the Quick Find box, enter Login, and select **Login Flows**.
2. Click **New**.
    
    ![Login flow edit page in Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/security_login_flow_setup_page.png)
3. Select the type of flow that you created.
    - If you used Flow Builder, select **Flow**.
    - If you used Visualforce, select **Visualforce Page**.
4. Enter a name for the login flow definition.
5. From the dropdown list of available flows, choose the login flow that you created.
6. Select a user license that's associated with the profile that you want to use for this login flow.
7. From the list of available profiles for this license, select the profile to associate with this login flow.
8. Save your changes.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_warning.png)
    
    Warning When Render Flow in Lightning Runtime is enabled, users using the login flow have access to Salesforce functionality before they complete the flow. Unauthorized user access presents a security risk. If you’re using the custom login flow to enforce security, we recommend that you don't enable this setting.

After you connect the login flow to a profile, you can edit or delete it from the Login Flows Setup page.