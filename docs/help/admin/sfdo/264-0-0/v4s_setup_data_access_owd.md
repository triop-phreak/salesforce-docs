---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e66d6ccae47d273665ebfce8a405c95145934e72b7a7f3d4cc68b15c9b4dc1d9
title: Configure Data Access in Organization-Wide Sharing Defaults
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_setup_data_access_owd.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_data_access_owd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c3eb2e92fba836b6aeffef49c7e984b281e4bf37807ee2a27f060ac62f45658
description: Establish the recommended baseline data access for all of your Salesforce users, including your website visitors.
products:
  - Nonprofit
release: "264"
---
# Configure Data Access in Organization-Wide Sharing Defaults

Establish the recommended baseline data access for all of your Salesforce users, including your website visitors.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note

Organization-Wide Defaults will no longer be applied to Site Guest Users for new orgs created after the [Salesforce Winter '20 release](https://releasenotes.docs.salesforce.com/en-us/winter20/release-notes/salesforce_release_notes.htm). Site Guest Users must be granted access via [Criteria Based Sharing](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_site_guest_user_access_volunteers.htm&release=264.0.0&type=5 "The System Admin must select Grant Guest Users Update Access in Volunteer Settings to allow guest users to update records shared with them.").

If your org was created on or after the [Winter '20 Release](https://releasenotes.docs.salesforce.com/en-us/winter20/release-notes/salesforce_release_notes.htm), use [Criteria Based Sharing rules](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_site_guest_user_access_volunteers.htm&release=264.0.0&type=5 "The System Admin must select Grant Guest Users Update Access in Volunteer Settings to allow guest users to update records shared with them.") to grant access to Site Guest Users.

If your org was created before the [Winter '20 Release](https://releasenotes.docs.salesforce.com/en-us/winter20/release-notes/salesforce_release_notes.htm), Organization-Wide Defaults are still enabled, but we recommend implementing Criteria Based Sharing.

1. From Setup, enter Sharing Settings in the Quick Find box, then select **Sharing Settings**.
2. Make sure that you're managing sharing settings for All Objects.
    
    ![Manage sharing settings for all objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/sharing_settings_for_all_objects.png)
3. Review the default access settings in the Organization-Wide Defaults section. If your organization is using an external sharing model, be sure to review the external access settings as well the internal access settings.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)
    
    Note You can tell you're using an external sharing model if the button above the Organization-Wide Defaults reads **Disable External Sharing Model** instead of **Enable External Sharing Model**.
    
    ![Organization wide defaults](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/org_wide_defaults.png)
    
    Compare them to the minimum Internal Access settings that V4S requires. Make sure that these objects have at least the minimum so that V4S can save information that authenticated volunteers submit on your website.
    
    • Lead—Public Read/Write
    
    • Account—Public Read Only
    
    • Contact—Public Read/Write
    
    • Campaign—Public Read/Write (controls sharing settings for Volunteer Jobs, Shifts, and Hours, which are all set to Controlled by Parent.)

What if you need more restrictive access than the minimum, for one or more of these objects? For example, what if you don't want to make all of your Campaigns public?

1. Set the organization-wide default sharing settings for Campaign to Private, the most restrictive setting.
2. Back on the Sharing Settings page, go to the Campaign Sharing Rules section.
3. Create a sharing rule to define an exception to the organization-wide sharing settings for V4S users. For example, if the record type is Volunteer Campaign and the user type is a Site Guest User, then give Public Read/Write access to Campaigns.