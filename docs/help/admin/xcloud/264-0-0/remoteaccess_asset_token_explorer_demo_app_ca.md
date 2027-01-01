---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24e4217a8cd14e9ee9b74da913d6a25687368e6bdc3aa2d631708aad866600f8
title: Demo the Asset Token Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/remoteaccess_asset_token_explorer_demo_app_ca.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_asset_token_explorer_demo_app_ca.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b0d13fcc529b450ba5e87c8862304014279067b6dc572dc2e63bfe4f1a5de54
description: For a quick demo of asset tokens, you can use the Asset Token Explorer demo app. The demo app simplifies your initial experience of getting an access token and exchanging it for the asset token.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Demo the Asset Token Flow

For a quick demo of asset tokens, you can use the Asset Token Explorer demo app. The demo app simplifies your initial experience of getting an access token and exchanging it for the asset token.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90040e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90040e63 ">To manage, create, edit, and delete OAuth apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90040e63 ">Manage Connected Apps</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note We don’t recommend using this demo app in an actual implementation.

1. In a browser, go to [https://asset-tokens.herokuapp.com/](https://asset-tokens.herokuapp.com/).
2. Enter your [My Domain](https://help.salesforce.com/articleView?id=domain_name_overview.htm&language=en_US) login URL or [Experience Cloud site URL](https://help.salesforce.com/articleView?id=networks_creating.htm&language=en_US). Then click **Validate URL** to initiate OAuth authorization.
3. For OAuth client ID, provide the consumer key from your connected app.
4. For OAuth client secret, provide the consumer secret from your connected app.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)
    
    Note To access the consumer key and consumer secret, from the App Manager, find the connected app and select **View** from the dropdown. Then click **Manage Consumer Details**. You're sometimes prompted to verify your identity before you can view the consumer key and consumer secret.
5. Click **Validate App Credentials**.
6. Click **Login to your Experience Cloud site**.
7. Log in to your Experience Cloud site as a customer.
8. Approve your connected app.
9. Click **Exchange Authorization Code** for an access token.

## Request the Asset Token

If you’re using the Asset Token Explorer demo app to request the asset token, follow these steps.

1. If your access token is expired, request a new one.
2. Review the sample data that is automatically filled in for your asset token request. Feel free to modify it. In an actual implementation, the asset’s metadata become the claims in your actor token.
3. Click **Build Actor Token**.
4. Review the resulting actor token with your data transformed into the actor token claims.
5. Click **Next**.
6. Review the protocol for exchanging your actor token and access token for an asset token.
7. Click **Next**.