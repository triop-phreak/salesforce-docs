---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35604a9217df038e3ee4e2255f90a617096ed3445aab2ee359892f18bad41517
title: Choose Distribution Type for Your Android App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_gather_android_choose_distribution_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_choose_distribution_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cca043ba2042c64418a1253e2fc1bbef7c796352a85e9c184361cfcd003af54b
description: Start the distribution process by selecting your distribution type. This step applies to public distribution only.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Choose Distribution Type for Your Android App

Start the distribution process by selecting your distribution type. This step applies to public distribution only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28411e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28411e55 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28411e55 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

If you're setting up private distribution, skip this step and go to [Create Service Account User and Find Your Google Play Developer ID](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_dev_ser_key_a.htm&release=264.0.0&type=5 "To manage the distribution your branded app with your developer account, Mobile Publisher needs your Service Account User and Google Play Developer ID info."). Private Android apps are distributed through Managed Google Play and don't require a distribution type selection in Mobile Publisher.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note Not sure which distribution type to choose? See [App Distribution Considerations](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_distribution_considerations.htm&release=264.0.0&type=5 "Choose the right distribution type based on your use case and Apple and Google guidelines. As an app developer, Salesforce complies with Apple and Google distribution guidelines, and violating the guidelines can cause Apple or Google to reject your branded app.") for guidance on public versus private distribution for your apps.

1. Choose **Public Distribution** from the App Distribution menu and select **Next**.
    
    ![Android distribution type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_dist_type_android.png)
2. Select **Copy** to copy the Salesforce Developer Email to your clipboard. You’ll need this email address when you log into your Google Play Developer account.
    
    ![Add Android email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_dev_email.png)