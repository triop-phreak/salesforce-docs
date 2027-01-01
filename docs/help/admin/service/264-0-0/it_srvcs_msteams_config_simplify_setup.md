---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0faf9839f5d4f6bd9f38099059acfa24ffa1ff0203898235c1d380b8424f1bc
title: Set Up Automated Microsoft Entra ID App Configuration for Microsoft Teams Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_msteams_config_simplify_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_msteams_config_simplify_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7375b441c61658a042268cd543fa0cd9d25f265f1e34e73dabe3995ef97c0af4
description: Run the automated setup to generate the full Microsoft Entra ID App with all required permissions and configurations, to eliminate manual configuration and reducing setup errors.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up Automated Microsoft Entra ID App Configuration for Microsoft Teams Integration

Run the automated setup to generate the full Microsoft Entra ID App with all required permissions and configurations, to eliminate manual configuration and reducing setup errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Set Up Microsoft Entra ID App Automatically

Run setup to automatically configure the Microsoft Entra ID app, including swarming, Single Sign-On (SSO), permissions, and redirect URLs.

1. From Setup, select **Salesforce Go**, and then search for Microsoft Teams for Employee Service on the Salesforce Go Home page.
2. Select **Microsoft Teams for Employee Service**.
3. To automatically configure the Microsoft Entra ID app, including permissions and redirect URLs, under Set Up Microsoft Entra ID App, click **Run Setup**.
4. On the Run Automated App Setup page, select Swarming and SSO, then click **Next**.
    
    - Swarming: Configures the delegated app with the required Microsoft Graph permissions and org auth-callback redirect URL.
    - SSO: Configures the delegated app with the preferred Experience Cloud site redirect URL and Teams extension.
5. To automatically complete the Microsoft Entra ID app setup, on the Review Steps page, click **Run Setup**.
6. On the Setup Complete page, review the status of each step, and then click **Close**.

## Configure Authentication Provider

Configure the Auth. Provider for secure communication between Salesforce and Microsoft Teams.

1. From Setup, in the Quick Find box, enter Auth Providers, and then select **Auth Providers**.
2. On the Auth Providers page, find and open the **microsoft\_auth\_provider** Auth Provider.
3. Click **Edit**.
4. Enter Consumer Key and Consumer Secret from the Salesforce ITSM for Teams (Delegated Access) Azure AD app.
5. For Authorize Endpoint URL, enter https://login.microsoftonline.com/{tenant\_id}/oauth2/v2.0/authorize and the for Token Endpoint URL, enter https://login.microsoftonline.com/{tenant\_id}/oauth2/v2.0/token. Replace the {tenant\_id} placeholder with your actual Azure Tenant ID.
6. For Registration Handler Type, select **Apex**.
7. For Registration Handler, select **MsTeamsItsmSSOHandler**. If MsTeamsItsmSSOHandler isn’t available, to refresh the latest configuration, go to Salesforce Go and turn Microsoft Teams for Employee Service off and then back on.
8. To maintain security best practices, for Execute Registration As, select a user account with only the Manage Users permission.
9. Save your changes.