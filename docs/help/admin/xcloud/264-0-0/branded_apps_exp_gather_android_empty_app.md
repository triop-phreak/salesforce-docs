---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fac94ce1573726dee1cdf1b2712211b387b7c75d2e70d43feae0cae4a229c061
title: Create a Placeholder App for Public Distribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_gather_android_empty_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_empty_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 510d065302a6963d2b7c881e10a72d4e7148c5a7c98a1fc006a70db5c07f3447
description: Create a placeholder app in your Google Play Console account. This step applies to public distribution only.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Create a Placeholder App for Public Distribution

Create a placeholder app in your Google Play Console account. This step applies to public distribution only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24975e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24975e86 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24975e86 ">Manage mySalesforce Apps</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important As part of the app creation process, Google requires an app package name during app registration. Make sure you use the exact Store ID from the Mobile Publisher Setup steps when creating the placeholder app.

Before you begin, make sure that you have a verified [Google Play developer account](https://play.google.com/console/signup) for an organization.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note Mobile Publisher can’t submit your app for review until your organization is successfully verified by Google. Make sure to follow Google’s requirements for [verifying your organization](https://support.google.com/googleplay/android-developer/answer/12778236?hl=en&ref_topic=12828635&sjid=249990880255078677-NC#). If your app requires advertiser verification, see [Document requirements for advertiser verification](https://support.google.com/adspolicy/answer/9872280) in Google Play Console Help.

1. Log in to your Google Play Console with your Google Play Developer account.
2. Select **Create App**.
3. Enter the App Name, which must match the name entered in the Google Play Title field in the metadata form. Enter the Package Name with the Store Identifier from the Mobile Publisher setup steps. These names must be an exact match.
    
    ![Fields in the Android setup, showing that the names must match.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/android_name.png)
4. In the App or Game category, select **App**.
5. In the Free or Paid category, select **Free**.
6. Review and accept all the required Google Developer Declaration policies, and then select **Create App**.
7. After you create the placeholder app, accept the terms. Select **Test and Release** | **Testing** | **, and then select internal app sharing.**
8. If a Review Terms button is available, select and complete the acceptance of terms.
9. Click **Accept** to finish.