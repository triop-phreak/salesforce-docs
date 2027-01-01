---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f714c9b1bdcd4d3c87332143fed7782e7369e1d828fcf8c6d0ce6f1f4044a18
title: Create a Named Credential for Data 360 Visualization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_viz_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e405168361a45d30525dd1e8e4532ff65a1316796c3cb26f84c444e862c7088
description: A named credential specifies the authentication parameters and the URL of a callout endpoint in a single definition. Create a named credential for users accessing Data 360 visualization (flex cards) to automatically authenticate them when making API calls to external systems.
products:
  - Manufacturing
release: "264"
---
# Create a Named Credential for Data 360 Visualization

A named credential specifies the authentication parameters and the URL of a callout endpoint in a single definition. Create a named credential for users accessing Data 360 visualization (flex cards) to automatically authenticate them when making API calls to external systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99902e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99902e72 ">To manage connected apps and create a named credential:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99902e72 ">Customize Application AND either Modify All Data OR Manage Connected
              Apps</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

1. Create a connected app to enable an external application to integrate with Salesforce using APIs and the OAuth standard protocol.
    1. From Setup, enter External Client Apps in the Quick Find box, then select **Settings** in the External Client App section.
    2. Click **New Connected App**.
    3. Enter a connected app name.
    4. Enter your email address.
    5. Select **Enable OAuth Settings**.
    6. Enter https://login.salesforce.com as a placeholder for the callback URL.
        
        You must change the callback URL after you complete step 2.
    7. From Available OAuth Scopes, select all scopes and add them to Selected OAuth Scopes.
    8. Click **Save**.
    9. Click **Continue**.
    10. Click **Manage Consumer Details**.
        
        A new window opens and a verification code is sent to your registered email address.
    11. Enter the verification code, and click **Verify**.
        
        Note the consumer key and consumer secret. You’ll update the authentication provider for the connected app with these details.
2. Update the authentication provider for the connected app with the consumer details.
    1. From Setup, in the Quick Find box, enter Auth. Providers, and then select **Auth. Providers**.
    2. Click **New** to create a new Authentication provider.
    3. Enter a name for the provider.
    4. Select Provider Type as **Salesforce**.
    5. Enter the consumer key value from the connected app definition.
    6. Enter the consumer secret value from the connected app definition.
    7. For Authorize Endpoint URL, enter the Salesforce URL suffixed with /authorize: https://login.salesforce.com/services/oauth2/authorize
    8. For Token Endpoint URL, enter the Salesforce URL suffixed with /token: https://login.salesforce.com/services/oauth2/token
    9. For Default Scopes, enter refresh\_token full.
    10. Select **Include Consumer Secret in SOAP API Responses**.
    11. Click **Save**.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)
        
        Important Update the configuration with the callback URL that is displayed in the Salesforce Configuration section of the Auth. Provider record page.
3. Create a named credential that can be associated to all users for a user profile.
    1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
    2. Click **New**, and **New Legacy**.
    3. Enter CONNECTEDTWIN as the label and the name.
    4. For URL, enter the org’s URL.
    5. For Identity Type, select **Named Principal**.
    6. For Authentication Protocol, select **OAuth 2.0**.
    7. For Authentication Provider, select **AutoAuthProvider**.
    8. For Scope, enter **refresh\_token full**.
    9. Select **Start Authentication Flow on Save**.
    10. Click **Save**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
        
        Note Log in to the org using your credentials. If authentication is successful, you see the Authentication Status field updated with your username.