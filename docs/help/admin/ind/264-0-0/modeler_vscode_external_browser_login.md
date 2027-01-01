---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2249ae1eaadb265e5e466298bdb02c915ef5f865f266057708e21a5b58141698
title: Enable External Browser Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_external_browser_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_external_browser_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4ec440fee68c096c517dc038541cd6742ca29920fd25d151bd5a9a58f46049c
description: Enable External Browser Login (EBL) to allow Consumer Goods Cloud mobile app users to authenticate through their device’s system browser instead of an embedded WebView. EBL supports advanced enterprise security features including Microsoft Intune Conditional Access SSO, FIDO2/passkeys, and biometric authentication.
products:
  - Consumer Goods
release: "264"
---
# Enable External Browser Login

Enable External Browser Login (EBL) to allow Consumer Goods Cloud mobile app users to authenticate through their device’s system browser instead of an embedded WebView. EBL supports advanced enterprise security features including Microsoft Intune Conditional Access SSO, FIDO2/passkeys, and biometric authentication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d30722e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30722e74 ">To configure My Domain authentication settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30722e74 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_important.png)

Important Make sure that My Domain is deployed in your org before you begin.

Perform these steps to enable External Browser Login for your mobile app.

1. From Setup, in the Quick Find box, enter **My Domain**, and then select **Authentication Configuration**.
2. Select **Use the native browser for user authentication on iOS**, **Use the native browser for user authentication on Android**, or both.
3. Save your changes.
4. Log in again to apply this change and authenticate through your system browser instead of an in-app WebView.

**Note:** If you use the default connected app, download or update the Consumer Goods mobile app and configure your authentication settings using the steps outlined above. If you use a custom connected app, add `cgcloud://oauth/success` as your callback URL in the Connected App or External Client App (ECA), update the sync package to version 264 to prevent validation errors, update the QR code with this new callback URL and regenerate the QR code, and reinstall the app. If you use MDM or Intune, allowlist `cgcloud://` in your app-configuration policy.