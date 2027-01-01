---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b01e66239afcc77cd957996b8103e3281896c8d8832fa004aa8b7a84c922e2c
title: Configure Manual Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ofm_manual_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ofm_manual_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 725ccfe11ab5bddef836557b0d6b8107494dddf30d93a731421f928c499e0abc
description: Your organization may want to manually register users instead of allowing them to register themselves. This can be done with a few configurations.
products:
  - Nonprofit
release: "264"
---
# Configure Manual Registration

Your organization may want to manually register users instead of allowing them to register themselves. This can be done with a few configurations.

- **[Update the Contact Page Layout](https://help.salesforce.com/s/articleView?id=sfdo.ofm_manual_registration.htm&release=264.0.0&type=5)**  
    Update the Contact page layout to give grantmakers access to log in to the portal as a fundseeker.
- **[Create Login](https://help.salesforce.com/s/articleView?id=sfdo.ofm_manual_registration.htm&release=264.0.0&type=5)**  
    Create the login for the fundseeker. Once created, the grantseeker will receive a welcome email that prompts them to create a password.

## Update the Contact Page Layout

Update the Contact page layout to give grantmakers access to log in to the portal as a fundseeker.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/setup.png), then click **Setup**.
2. Click **Object Manager.**
3. In the list of objects, click **Contact**.
4. Select the Contact Layout that is assigned to the system administrator profile. For example, **Contact Layout**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/images/icon_note.png)
    
    Note You can check what layout is assigned to the system administrator profile by clicking **Page Layout Assignments**.
5. Click **Mobile & Lightning Actions**.
6. Drag **Enable Customer User** and **Log in to Experience as User** into the Salesforce Mobile and Lightning Experience Actions.
7. Click **Save**.

## Create Login

Create the login for the fundseeker. Once created, the grantseeker will receive a welcome email that prompts them to create a password.

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/app_launcher_grey.png)), find and select **Contacts**.
2. Select an existing Contact.
3. Click **Enable Customer User**.
4. Enter the user’s Email.
5. Press tab to autofill Username and Nickname.
6. Select **Customer Community Plus Login** as the user license.
7. Select **Grantseeker Plus Login** as the profile.
8. Click **Save**.
9. Navigate to the Contact’s record, then click **Log in to Experience as User** to view what the user will see.