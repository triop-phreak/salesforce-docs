---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9b7a41aa3761d93763683957a786382777c03a3467252a81880ed6dddd8d039
title: Enable Apex Class and Visualforce Page Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_enable_apex_class_and_visualforce_page_access_27622.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_enable_apex_class_and_visualforce_page_access_27622.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db187edca2ce3594476c66e3c3b60e0f9d77d4422115f9339c216a48c201899d
description: Apex classes are part of the underlying code for ​Salesforce Industries Communications, Media, and Energy. Apex classes also control Visualforce pages, which are used throughout ​Salesforce Industries Communications, Media, and Energy. Apex classes and Visualforce pages are critical to ​Salesforce Industries Communications, Media, and Energy and must be enabled for all profiles.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable Apex Class and Visualforce Page Access

Apex classes are part of the underlying code for ​Salesforce Industries Communications, Media, and Energy. Apex classes also control Visualforce pages, which are used throughout ​Salesforce Industries Communications, Media, and Energy. Apex classes and Visualforce pages are critical to ​Salesforce Industries Communications, Media, and Energy and must be enabled for all profiles.

1. From Setup, type User in the Quick Find box and click **User Management Settings**.
2. Set the Enhanced Profile User Interface option to **Enabled**.
3. From Setup, type Users in the Quick Find box and click **Profiles**.
4. Find the profile for the users and click the profile name.
5. From the Profile Overview page, click **Apex Class Access**.
6. Click **Edit**.
7. Select every class from the **Available Apex Classes** list and click **Add** to add them to the **Enabled Apex Classes** list.
    
    ![All Apex Classes are enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_apexclassaccess.jpg)
8. Click **Save**.
9. Go back to the Profile Overview page.
10. Click **Visualforce Page Access**.
11. Click **Edit**.
12. Select every page from the **Available Visualforce Pages** list and click **Add** to add them to the **Enabled Visualforce Pages** list.
    
    ![All Visualforce pages are enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_visualforcepagesaccess.jpg)
13. Click **Save**.