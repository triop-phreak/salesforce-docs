---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ea153297aeae49e92539e609006cef66a113b88acad64835d36905c9889dc52
title: Setup MCE DAM Connect with Named Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_dam_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_dam_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0776393ecc4d3cee0b92749a3a6acbb25895dc0564d281cd11a6eb8222f9db4c
description: Complete this one-time setup for each instance of Digital Asset Management (DAM) Connect package to access and insert Marketing Cloud Engagement (MCE) images directly in Marketing Cloud Next Content Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Setup MCE DAM Connect with Named Credentials

Complete this one-time setup for each instance of Digital Asset Management (DAM) Connect package to access and insert Marketing Cloud Engagement (MCE) images directly in Marketing Cloud Next Content Builder.

## Prepare Marketing Cloud for DAM Connect Setup

Before starting this process, configure the installed packages and the correct keys from Marketing Cloud. The installed package creates the API connection and appropriate app permission scope between Marketing Cloud Next and Marketing Cloud Engagement.

1. Go to Marketing Cloud Engagement **Setup** | **Apps** | **Installed Packages**.
2. Create or open your package and set the component integration type to **Server-to-Server**. If your package is labeled **Web App** or **Public App**, Salesforce can’t authenticate.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note Packages labeled **Web App** or **Public App** can't authenticate with Salesforce.
3. Copy these exact values:
    - Client ID
    - Client Secret (not the JWT Signature Secret)
    - Authentication Base URI
    - REST Base URI
4. Add these API integration scopes to the package (**Add Component** | **API Integration**, and then check the boxes).
    
      
    | Category | Scope | Why |
    | --- | --- | --- |
    | Assets | Read | Required—picker calls `/asset/v1/content/assets` |

## Configure the External Credential

Configure the engine that handles the background OAuth token exchange.

1. In Salesforce Setup, go to **Named Credentials** | **External Credentials** tab, open the packaged **MCE External Credential**, and edit **Identity Provider URL**.
2. For **Authentication Protocol**, select **OAuth 2.0**.
3. For **Authentication Flow Type**, select **Client Credentials with Client Secret Flow**.
4. For **Identity Provider URL**, paste your SFMC Authentication Base URI and append `/v2/token` to the end.
    
    For example, `https://[tenant].auth.marketingcloudapis.com/v2/token`.
5. Select **Pass client credentials in request body**.
    
    SFMC requires this step because it doesn’t read credentials from the standard HTTP Authorization header.
6. Save your changes.

## Configure the Principal and Map Permissions

Store the secrets and grant permission to your Salesforce users.

1. Edit the packaged **IntegrationUser** principal and enter the Client ID and Secret.
2. Paste your SFMC Client ID and Client Secret into the respective text fields and save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note Don't add the Client ID and Secret as custom authentication parameters.
3. From Setup, in the Quick Find box, enter and select **Permission Sets**. Open your integration permission set.
4. Go to **External Credential Principal Access**, click **Edit**, and enable your new principal.
5. Assign this permission set to your user record.

## Configure the Named Credential

Configure the named credential that defines the endpoint DAM Connect uses.

1. Edit the packaged **MCE Named Credential** (API name `mcuiapps__MCE_NamedCred`).
2. For **URL**, paste your REST Base URI without a trailing slash.
    
    For example, `https://<tenant>.rest.marketingcloudapis.com`
3. For **External Credential**, select the external credential that you created.
4. Save your changes.