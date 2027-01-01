---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22cf6d2e3d685c3364f03edf7e3aa78dc0dc5cdb84e88cf069021b8e710ec393
title: Configure Object and Field Permissions in Public Access Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_setup_website_config_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_website_config_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 148b1e23cf67bc140dd4e8d1f3246118df4ab8573df7909772bfab0cc43a7621
description: The last step in configuring data access is making sure your Site's public access settings give permission to read, create, and edit the dozen or so objects that Volunteers for Salesforce needs to do its job.
products:
  - Nonprofit
release: "264"
---
# Configure Object and Field Permissions in Public Access Settings

The last step in configuring data access is making sure your Site's public access settings give permission to read, create, and edit the dozen or so objects that Volunteers for Salesforce needs to do its job.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note The following steps assume you're using the Enhanced Profile User Interface. If you're using the Original Profile Interface, the path to these settings and the actions you take are slightly different.

1. On the Site Detail page, click **Public Access Settings**.
2. On the Volunteers Profile page, click **Object Settings**.
    
    ![Objects Settings on the Site Guest User profile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/site_guest_user_profile_object_settings.png)
3. For each of these standard objects, edit object permissions and field permissions.
    
    - Accounts
    - Campaigns
    - Contacts
    - Documents
    - Leads
    
    1. Click the object name, then click **Edit**.
    2. In the Object Permissions section, enable **Read** and **Create** permissions for the object.
        
        ![Object permissions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/profile_object_permissions.png)
    3. In the Field Permissions section, look for all volunteer-related fields (all have "volunteer" in the field name) and enable **Read** and **Edit** permissions.
        
        For example, these are some of the Volunteer fields on the Contact object.
        
        ![Volunteer field permissions on the Contact object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/profile_contact_field_perms.png)
    4. **Save** your changes and repeat for each object listed above.
4. On the Object Settings page, click **Volunteer Hours**.
5. Click **Edit**. In the Object Permissions section, enable **Read** and **Create** permissions for the object. In the Field Permissions section, enable **Read** and **Edit** permissions for all volunteer-related fields.
6. **Save** your changes.
7. For each of these custom objects, enable **Read** permissions and field permissions:
    
    - Job Recurrence Schedules
    - Volunteer Jobs
    - Volunteer Recurrence Schedules
    - Volunteer Shifts
    - Households—Required if you're using the Household object in the Nonprofit Success Pack or in a custom configuration. If you're not sure, go ahead and enable the permission. It won't hurt anything.
    
    1. On the Object Settings page, click the object name, then click **Edit**.
    2. In the Object Permissions section, enable the **Read** permission for the object.
    3. In the Field Permissions section, enable **Read** and **Edit** permissions for all volunteer-related fields.
    4. **Save** your changes and repeat for each object listed above.

That's it! You've done painstaking work to get access and permissions squared away. The good news is that this part of configuration is a one-time process. You're done with data access configuration unless you later add custom fields to Contact or any of the Volunteers objects. In that case, don't forget to come back to the Volunteers Profile to set Read and Create field permissions.