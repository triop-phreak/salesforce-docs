---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd8846b588cf9ac51adce9db4ef529f2058e0ffec41e46689f438d65a653f074
title: GM Use Manual Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_use_manualregistration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_use_manualregistration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec16442df28022573baa36f7c30646947a5a5e92c672be6956fd622147cb1732
description: Set up Grants Management for manual registration by updating the contact page layout and creating a login for the grantseeker.
products:
  - Nonprofit
release: "264"
---
# GM Use Manual Registration

Set up Grants Management for manual registration by updating the contact page layout and creating a login for the grantseeker.

- **[Configure Manual Registration](https://help.salesforce.com/s/articleView?id=sfdo.gm_use_manualregistration.htm&release=264.0.0&type=5)**  
    Your organization may want to manually register users instead of allowing them to register themselves. This can be done with a few configurations.
- **[Update the Contact Page Layout](https://help.salesforce.com/s/articleView?id=sfdo.gm_use_manualregistration.htm&release=264.0.0&type=5)**  
    Update the Contact page layout to give grantmakers access to log in to the portal as a grantseeker.
- **[Create Login](https://help.salesforce.com/s/articleView?id=sfdo.gm_use_manualregistration.htm&release=264.0.0&type=5)**  
    Create the login for the grantseeker. Once created, the grantseeker will receive a welcome email that prompts them to create a password.

## Configure Manual Registration

Your organization may want to manually register users instead of allowing them to register themselves. This can be done with a few configurations.

## Update the Contact Page Layout

Update the Contact page layout to give grantmakers access to log in to the portal as a grantseeker.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/setup.png), then click **Setup**.
2. Click **Object Manager.**
3. In the list of objects, click **Contact**.
4. Select the Contact Layout that is assigned to the system administrator profile. For example, **Contact Layout**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_note.png)
    
    Note You can check what layout is assigned to the system administrator profile by clicking **Page Layout Assignments**.
5. Click **Mobile & Lightning Actions**.
6. Drag **Enable Customer User** and **Log in to Experience as User** into the Salesforce Mobile and Lightning Experience Actions.
7. Click **Save**.

## Create Login

Create the login for the grantseeker. Once created, the grantseeker will receive a welcome email that prompts them to create a password.

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/app_launcher_grey.png)), find and select **Contacts**.
2. Select an existing Contact.
3. Click **Enable Customer User**.
4. Enter the user’s Email.
5. Press tab to autofill Username and Nickname.
6. Select **Customer Community Plus Login** as the user license.
7. Select **Grantseeker Plus Login** as the profile.
8. Click **Save**.
9. Navigate to the Contact’s record, then click **Log in to Experience as User** to view what the user will see.