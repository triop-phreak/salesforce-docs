---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0b6c8bcd43b7157b900a73fff4025c034f6b97014522a3c1c1700739d15a1e9
title: Create a Connected App for the Consumer Goods Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_connected_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_connected_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cba055e5da0a50973fca7312cc5fb31006f96fc2c3f0e8ea426bbb5411072d3b
description: To enable the Consumer Goods Cloud offline mobile app integrate with Salesforce via APIs, use the default connected app. From Spring’24, the CG Cloud offline mobile app comes integrated with a default Consumer Goods Cloud connected app. To switch to a company-specific or custom connected app, you can create a custom org and share its QR code with your sales reps to connect their CG Cloud offline mobile app to this custom connected app.
products:
  - Consumer Goods
release: "264"
---
# Create a Connected App for the Consumer Goods Offline Mobile App

To enable the Consumer Goods Cloud offline mobile app integrate with Salesforce via APIs, use the default connected app. From Spring’24, the CG Cloud offline mobile app comes integrated with a default Consumer Goods Cloud connected app. To switch to a company-specific or custom connected app, you can create a custom org and share its QR code with your sales reps to connect their CG Cloud offline mobile app to this custom connected app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23629e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23629e61 ">To create a connected app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23629e61 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. To continue creating connected apps, contact Salesforce Support. See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

1. From Setup, in the Quick Find box, enter Apps, and then select **Settings** in the External Client Apps section.
2. Click **New Connected App**.
3. Enter a name.
4. Enter the contact email address and phone number.
5. Select **Enable OAuth Settings**.
6. In Callback URL, enter https://login.salesforce.com/services/oauth/success, or https://test.salesforce.com/services/oauth/success, for a testing sandbox.
7. In Selected OAuth Scopes, select these options:
    1. Access the identity URL service (id, profile, email, address, phone)
    2. Manage user data via APIs (api)
    3. Perform requests at any time (refresh\_token, offline\_access)
8. Deselect **Require Secret for Web Server Flow**, if selected.
9. To prevent logout due to inactivity, deselect **Require Secret for Refresh Token Flow**, if selected.
10. To prevent repeated authentication popups when you launch the app, deselect **Issue JSON Web Token (JWT)-based access tokens for named users**, if selected.
11. Save your changes.

#### See Also

- [Connected Apps](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_overview.htm&type=5&language=en_US)