---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f2e0cded41453d457653dbd258017ba32b7a16674e34dd93386aadb06d643f2
title: Enable Marketing Cloud Engagement Push Notifications for Mobile Publisher Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_marketing_cloud_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_marketing_cloud_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3c675d23c1f3157cd9e2fd6422c3781d8df7d60d124333afeb4a7718a27654b
description: After you set up MobilePush in Marketing Cloud Engagement, you can enable push notifications for your Mobile Publisher apps. You can specify different configurations for production and sandbox orgs.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Enable Marketing Cloud Engagement Push Notifications for Mobile Publisher Apps

After you set up MobilePush in Marketing Cloud Engagement, you can enable push notifications for your Mobile Publisher apps. You can specify different configurations for production and sandbox orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9884e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9884e47 ">To create and modify a Mobile Publisher project to enable Marketing Cloud
              Engagement push notifications:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9884e47 ">Manage mySalesforce Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9884e47 ">To create and modify a site:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9884e47 ">Create and Set Up Experiences</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note A Marketing Cloud Engagement license is required to access this feature. Contact your account executive to enable Engagement.

Before you set up push notifications for your Mobile Publisher app, create a [MobilePush](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_mobilepush.htm&type=5&language=en_US) account.

![The fields in a MobilePush account where you record values to enter in Mobile Publisher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_marketing_cloud_admin.png)

1. In your MobilePush account from Engagement, select the **Administration** tab.
2. Locate your app, and in the **Actions** column, from the dropdown list, select **Settings**.
3. Record the values in these fields.
    
    - App ID
    - Access Token
    - App Endpoint
    - Account ID (Also known as MID)
4. From Setup, in the Quick Find box, enter Mobile Publisher, and then select **Mobile Publisher**.
5. Open your app’s Setup for Mobile Publisher project. Select **Enable Marketing Production Site** or **Sandbox Site**.
6. Complete the required fields. Enter the information that you collected from your MobilePush account.
    
    See [Mobile Publisher Fields for Push Notifications](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_marketing_cloud_fields.htm&release=264.0.0&type=5 "Review the information that you gather and provide to Mobile Publisher when you configure push notifications for your app.") for more information on each field.

#### See Also

- [Demo Mobile Publisher Push Notifications on Core](https://solutionscentral.io/posts/ebc05220-d25b-11ed-aafd-d548e15844f4/demo-mobile-publisher-push-notifications-on-core)