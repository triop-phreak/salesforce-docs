---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c42bce9b52848b312bb56494d15af52d1421cf1f807ef3c9bc4c07992cef1259
title: Configure the Named Credentials for Data Processing Engine Debug
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_dpe_debug_named_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_named_credentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e565d849dc9bad8f6a354bf1d757ea899c94441978c07f6f4f3cedd9150a28ce
description: Named credentials specify the URL of a callout endpoint and its required authentication parameters in one definition. Update the named credentials for the connected app for the Data Processing Engine Debug app.
products:
  - Manufacturing
release: "264"
---
# Configure the Named Credentials for Data Processing Engine Debug

Named credentials specify the URL of a callout endpoint and its required authentication parameters in one definition. Update the named credentials for the connected app for the Data Processing Engine Debug app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45537e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45537e63 ">To create, edit, or delete named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45537e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Note the callback URL in the authentication provider associated with the ToolingAppDPE connected app.

1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
2. Click **Edit** in the quick action menu next to ToolingRestDPE.
3. Enter the callback URL from the authentication provider. Then, replace the “authcallback/ToolingAPIAuthDPE” part of the URL with services/data/v53.0/tooling/.
    
    The URL looks like this: https://yourdomain.salesforce.com/services/data/v53.0/tooling/.
4. Select **Named Principal** as the identity type.
5. Select **OAuth 2.0** as the authentication protocol.
6. Search for and select **ToolingAPIAuthDPE** as the authentication provider.
7. Enter refresh\_token full as the scope.
8. Save your changes.
    
    ![The Named Credentials Edit page for ToolingRestDPE.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_named_credentials.png)
9. To finish setting up the named credential, enter your Salesforce username and password.
    
    ![Access verification page for the named credential.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_allow_access.png)
10. Click **Allow**.
    
    The Data Processing Engine Debug app is now ready for use.