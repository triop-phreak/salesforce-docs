---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ac0e49e20880e7284fb67d68e5939062e1a53e2d1d853df61528544c02f3161
title: Create a Placeholder App with Privacy Questions and Age Ratings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_gather_ios_empty_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_ios_empty_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff16f3edf588b9bc9183e62ad0d0a9ae7f6f099b059a60559ab59e4508604a51
description: Create a placeholder app in your App Store Connect account.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Create a Placeholder App with Privacy Questions and Age Ratings

Create a placeholder app in your App Store Connect account.

After logging into https://appstoreconnect.apple.com, complete these steps.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_important.png)

Important Apple has introduced new requirements for some content rights information, including more granular age ratings and new ratings questions. You must update your age ratings and answer the new questions by January 26, 2026, in order to continue submitting app updates. These requirements are also enforced for apps that are privately distributed.

1. Click **My Apps**.
2. Click **+**, then **New App**.
3. Set the platform to iOS, and fill out the required fields.
    1. Fill out the App Name, which must match the name entered in the App Store Name field in the metadata form.
    2. Set the Primary Language to the same language that you entered in the Mobile Publisher submission.
    3. Select the value in the Store Identifier field presented in Mobile Publisher as the Bundle ID.
    4. Enter Salesforce-MM-DD-YYYY for the SKU.
        
        An example for Salesforce-MM-DD-YYYY is Salesforce-07-01-2020.
4. For the User Access, select **Full Access**.
5. Click **Create**.
6. Select the placeholder app that you created.
7. In the sidebar, select **App Privacy**.
8. Click **Get Started**.
9. Specify data that your app collects from your company or from your third-party partners.
    
    To learn more about the baseline disclosures for your Experience Cloud Mobile Publisher iOS app, see [App Privacy Data Types for Mobile Publisher for Experience Cloud Apps](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_ios_privacy.htm&language=en_US).
    
    To learn about the baseline disclosures for your Salesforce Mobile Publisher iOS app, see [App Privacy Data Types for the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_ios_privacy.htm&language=en_US).
10. After you answer the app questions, click **Publish** in the top-right corner of the privacy page.
11. In the Distribution tab, select the App Information section.
12. Select **Edit** next to **App Age Ratings** and answer all the seven steps listed. Generally, the default answer is No to most of the questions, but your app’s needs can be different. We recommend you pay special attention to the Capabilities and the Wellness or Medical sections.
13. Select **Done**.