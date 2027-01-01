---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c8a779080779dcda90f5fe4646bf641fa6d9ac9207d99600137c5813ffa68c3
title: Set Up URL Schemes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_deep_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_deep_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42f49e149896299b04e6f6c7474267ad626e10ade36f82dcd88d2801439b48f8
description: You can specify URL schemes for other apps and send users to external content inside the Mobile Publisher app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Set Up URL Schemes

You can specify URL schemes for other apps and send users to external content inside the Mobile Publisher app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8612e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8612e53 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8612e53 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note

Mobile Publisher doesn’t support inbound URL schemes, such as using a URL scheme to deep link into a Mobile Publisher page. Mobile Publisher supports outbound URL schemes, such as opening an external app from Mobile Publisher.

Mobile Publisher for Experience Cloud doesn't support advanced deep linking authentication (e.g., a logged in user taps on a link and is automatically authenticated to another site or portal). Mobile Publisher also doesn't support any type of biometric encryption to achieve advanced deep linking authentication.

1. From Setup, enter Mobile Publisher in the Quick Find box, then select **Mobile Publisher**.
2. Select your branded Experience Cloud app.
3. In the Allowlist Custom URL Schemes section, click **Add Custom URL Scheme**.
4. Add the URL scheme for the app you would like your Experience Cloud app to be able to open. You can add up to five links. For example, the URL scheme for Twitter would be:
    
    ![Allowlist Custom URL Schemes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_deep_link.png)
5. Click **Submit**.

Mobile Publisher builds and submits a new app and makes it available to you for review.