---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c67d6e42f534979b3d7ec7444eb5a6ec0a88c76a192381ee1b5848ea71824d1b
title: Set Time Value for Biometric Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_biometric_id_ios_android_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_biometric_id_ios_android_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cea4259df50e2a20e3a10a22b29e80721f036986fcf6f311cf08ad1212ff761
description: By default, users must reenter biometric ID credentials when the app is in the background for more than 15 minutes. You can set your own time value requirement by adding a custom attribute.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Set Time Value for Biometric Login

By default, users must reenter biometric ID credentials when the app is in the background for more than 15 minutes. You can set your own time value requirement by adding a custom attribute.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11856e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11856e67 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11856e67 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_important.png)

Important Remember to wrap attribute values in quotation marks.

1. From Setup, enter Mobile Publisher in the Quick Find box, then select **Mobile Publisher**.
2. In the External Client Setting tab, select the external client app you want to change the biometric ID unlock time value for.
3. In the Custom Attributes section, click the plus sign.
4. For the attribute key, enter REQUIRE\_BIOMETRICS\_AFTER. For the attribute value, enter the value in minutes wrapped in quotation marks.
5. Click **Save**.