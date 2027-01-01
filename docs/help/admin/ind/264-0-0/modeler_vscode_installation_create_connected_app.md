---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8785921713325355458486c1a7bb6da671121adca1757e7f135d7177c6a656f
title: Create a Connected App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_installation_create_connected_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_create_connected_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d26e4c4611bf4f9f7a51e69df6638d8a484ae26a045ed6bb9830c9c5b0cc1ff
description: To enable Visual Studio Code based Modeler to integrate with Salesforce via APIs, create a connected app.
products:
  - Consumer Goods
release: "264"
---
# Create a Connected App

To enable Visual Studio Code based Modeler to integrate with Salesforce via APIs, create a connected app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6978e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6978e60 ">To create a connected app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6978e60 ">Admin</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

1. From Setup, enter External Client Apps in the Quick Find box, and then select **External Client App Settings**.
2. To create a connected app, select **New Connected App**.
3. Enter a name.
4. Enter the contact email ID and phone number.
5. Select **Enable OAuth Settings**.
6. In **Callback URL**, enter `http://localhost:3000/fake/services/oauth/success`.
7. In Selected OAuth Scopes, select these options :
    - **Access the identity URL service** (id, profile, email, address, phone)
    - **Manage user data via APIs** (api)
    - **Perform requests at any time** (refresh\_token, offline\_access)
8. Deselect these options: **Require Secret for Web Server Flow**, **Require Proof Key for Code Exchange (PKCE) Extension for Supported Authorization Flows**, and **Require Secret for Refresh Token Flow**.
9. To prevent repeated authentication popups when you launch the app, deselect **Issue JSON Web Token (JWT)-based access tokens for named users**, if selected.
10. Save your changes.