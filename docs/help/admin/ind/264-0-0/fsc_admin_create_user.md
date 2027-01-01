---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4a5a715ad8cae636b826f270de044f5c7f5fc583905fce7b288a607438e8062
title: Create Users in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f05fb3804a2d4f6aa0a44b375fe038cdf38bd294f7f0a24f1b24fcb71043d71a
description: Create users for Financial Services Cloud and assign the required permissions using profiles and permission sets.
products:
  - Financial Services
release: "264"
---
# Create Users in Financial Services Cloud

Create users for Financial Services Cloud and assign the required permissions using profiles and permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, enter Users in Quick Find, then select **Users**.
2. Create a user. Assign it the Salesforce user license.
3. Based on the persona of the user, assign a profile, such as System Admin, Advisor, Personal Banker, or a custom profile.
4. Save your changes.
5. Click **Permission Set Assignments** and then click **Edit Assignments**.
6. From Available Permission Sets, add the relevant permission sets to Enabled Permission Sets.
    
    | User Persona | Permission Sets to Add |
    | --- | --- |
    | Admin | Financial Services Cloud Standard, Advisor Access, and Personal Banker Access |
    | Advisor | Financial Services Cloud Standard and Advisor Access |
    | Personal Banker | Financial Services Cloud Standard and Personal Banker Access |
    | Teller | Financial Services Cloud Basic and Teller Access |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note You can assign custom permission sets to provide more access, as required by the user’s persona. For example, customize Advisor profile permissions to allow advisors to delete financial account role (FAR) records.
7. Save your changes.
8. For Enterprise Editions and Unlimited Editions only, proceed with the following steps to assign Client Segmentation app access permissions to Admin user.
    1. From Setup, enter Users in the Quick Find box, and then select **Users**.
    2. Click the username with the System Administrator profile.
    3. Click **Permission Set Assignments**, and then click **Edit Assignments**.
    4. Select the Client Segmentation Admin permission set.
    5. Click **Add**, then click **Save**.
9. For Enterprise Editions and Unlimited Editions only, proceed with the following steps to assign Client Segmentation app access permissions to other users in your organization.
    1. From Setup, enter Users in the Quick Find box, and then select **Users**.
    2. Click the name of a user who requires access to the Client Segmentation App app.
    3. Click **Permission Set Assignments**, and then click **Edit Assignments**.
    4. Select the Client Segmentation Analytics User permission set.
    5. Click **Add**, then click **Save**.
    6. Repeat these steps for all users who require access to the Client Segmentation App app.

#### See Also

- [Create User Profiles for Other User Personas in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_user_profiles_others.htm&release=264.0.0&type=5 "Create profiles to define the permissions and field-level security settings for other users in your organization.")