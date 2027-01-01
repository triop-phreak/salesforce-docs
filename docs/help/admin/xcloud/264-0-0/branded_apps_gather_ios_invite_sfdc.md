---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2d368b3a01c594fd5729a4a1ebffa7f12aa39fa7a858deb18265949d6561fb6
title: Invite Salesforce to Your App Store Connect Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_gather_ios_invite_sfdc.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_ios_invite_sfdc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25e102c059f1c88020daf241bb62ccebea654a4253ae572ed44e2f2714f6a863
description: To distribute your branded app, grant Salesforce with App Manager access to your App Store Connect.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Invite Salesforce to Your App Store Connect Account

To distribute your branded app, grant Salesforce with App Manager access to your App Store Connect.

Complete these steps after logging into https://appstoreconnect.apple.com.

1. Navigate to Users and Access.
2. To add a user, click **+** to add a user.
3. Fill out these fields:
    1. Enter Publisher for the First Name.
    2. Enter Salesforce for the Last Name.
    3. Enter the Salesforce Developer Email address for Email.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)
        
        Note Salesforce provides the Salesforce Developer Email address when you select an app distribution type. To view the email address, in Salesforce, go to **Setup** | **Mobile Publisher** and open your iOS or Android draft. In the App Distribution section, click the **Choose App Distribution Type** link. Select **Public** or **Private** (you can change this selection before you submit the draft) and click **Next**. The App Distribution dialog displays the email address beside the Copy button.
4. Select the **App Manager** role.
5. Check the **Access to Certificates, Identifiers & Profiles** check box.
6. Under Apps, select the Salesforce Mobile Publisher app you created earlier.
7. Click **Invite**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_important.png)

Important Remind your Apple developer store owner or admins to not remove the Mobile Publisher Developer ID user from the account or organization.