---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b411d196bece1baa217fd4a80293ab32f003a1795ea8decfb5123ed30e4c2b02
title: Change Distribution Type for iOS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_distribution_change_type_ios.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_change_type_ios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b22dac2b84678bbd67a602905c7490024e5c7fbeb6105c41a2d8ecce41de486
description: You can change the distribution type for your iOS app.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Change Distribution Type for iOS

You can change the distribution type for your iOS app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11139e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11139e64 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11139e64 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_important.png)

Important Changing the distribution type for iOS requires a new managed package to be installed and updates to the Bundle ID. If you must change the distribution type for your app, it’s best to do so before your app is live. You can’t use the same app name for any app that's live that you want to change the distribution type for. See [App Distribution Type Considerations](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_considerations.htm&type=5&language=en_US) before changing the distribution type for your app.

1. From Setup, enter Mobile Publisher in the Quick Find box, then select **Mobile Publisher**.
2. Choose the app you want to change the distribution type for.
3. Go to the App Distribution section, and select **Change App Distribution Type**.
    
    ![Change Distribution Type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_change_dist_type.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)
    
    Note You can change the distribution type for your existing iOS app only if the app isn’t live. If you want to change the distribution type of your live iOS app, create and submit a new app. Then, ask users to uninstall the existing app and install the new app.
4. Read about the impact of changing your distribution type and click **Confirm**.
    
    ![Change distribution type pop up message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_change_dist_type_pop.png)
5. Choose your new distribution type and click **Save**.
    
    ![iOS distribution type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_dist_type_ios.png)