---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a1d85d03d68433dc29db15b246bb87fb9cbb429eac8f5ebfba4f35ecbbd36d5
title: Create Service Account User and Find Your Google Play Developer ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_gather_android_dev_ser_key_a.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_dev_ser_key_a.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c38a4976b3256434bc6a611210448e0acc30d1de338eb5088cefea184d1030b3
description: To manage the distribution your branded app with your developer account, Mobile Publisher needs your Service Account User and Google Play Developer ID info.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Create Service Account User and Find Your Google Play Developer ID

To manage the distribution your branded app with your developer account, Mobile Publisher needs your Service Account User and Google Play Developer ID info.

Complete these steps from your Google Play Console.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important

You must be the Account Owner of your Google Cloud Platform account to perform the following steps.

1. Log in to your **Google Cloud Console** (https://console.cloud.google.com/) using the same email associated with your **Google Play Console** account.
2. In the search bar, search for **Create a Project**, fill in the **Project name**, and click **Create**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note You can skip creating a new project if you want to reuse an existing project from your Google Cloud Console.
3. Search for **APIs and Services** in the search box, choose **Library** from the left-hand navigation bar and search for **Google Play Android Developer API**.
4. Select **Google Play Android Developer API** and click **Enable**.
5. After it‘s enabled, from the home page, search for **Service Accounts** in the search bar.
6. At the top of the page, click **\+ Create Service Account**.
7. Enter the Service Account Name. This field automatically populates the Service Account ID.
8. Click **Create and Continue**.
9. In the **Grant this service account access to project** section, select the role as **Service Accounts** | **Service Account User**, then click **Continue**.
10. Leave the optional **Grant user access to this service account** section blank and click **Done**.
11. Now that a new service account has been created, click the three dots under **Actions** and select **Manage Keys**.
12. Click **Add Key** | **Create New Key** then select **JSON** and choose **Create**. This action saves the JSON onto your computer (you must upload this file later to the Mobile Publisher Setup).
13. From the left panel navigation menu, click **Service Accounts**, then click the newly created service account.
14. Copy the email address of the Service Account User you created to your clipboard. The email appears under the **Email** field under the **Details** tab. The email address must end in .iam.gserviceaccount.com.

Now go back to the Google Play Console, and from the left panel navigation menu, click **Account Details** and copy the 19-Digit ID from the **Developer Account ID** field. Alternatively, you can also find your Google Play Developer ID in the URL of your browser address bar.

- In your browser address bar, look for `https://play.google.com/console/u/0/developers/<19 Digit ID>/app-list`.
- Copy the set of 19 digits (your Google Play Developer Account ID) after `developers/` to your clipboard.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note The private key that you download from the Google Play Console is a different JSON file than the Firebase admin SDK private key that you download when you set up push notifications.