---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b69f858cc36ec306f5b586987035eacf8a1e36550ec204afd715066db9bd298
title: Display Vlocity End-User Tabs by Default
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_display_vlocity_end_user_tabs_by_default_26994.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_display_vlocity_end_user_tabs_by_default_26994.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3dc8398910404bf47a686ca8df5e8e366404f84ed34e77af0ea32604917b822
description: ​Salesforce Industries Communications, Media, and Energy is preconfigured to display Vlocity tabs meant for end users and hide tabs meant for admins. ​Salesforce Industries Communications, Media, and Energy default tab settings will not overwrite any default tab settings you set in profiles.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Display Vlocity End-User Tabs by Default

​Salesforce Industries Communications, Media, and Energy is preconfigured to display Vlocity tabs meant for end users and hide tabs meant for admins. ​Salesforce Industries Communications, Media, and Energy default tab settings will not overwrite any default tab settings you set in profiles.

To display Vlocity end-user tabs by default:

1. From Setup, type User in the Quick Find box and click **User Management Settings**.
2. Set the Enhanced Profile User Interface option to **Enabled**.
3. From Setup, type Users in the Quick Find box and click **Profiles**.
4. Find the profile for the users and click the profile name.
5. On the Profile Overview page, click **Object Settings**.
6. Click the first object that contains tabs to display, for example, **Households**.
7. Click **Edit**.
8. In the Tab Settings section, select **Default On**.
    
    ![Under Tab Settings, Default On is selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_profiles_tabsettings_defaulton.jpg)
9. Click **Save**.
10. To hide Vlocity configuration tabs from end users:
    
    - Click the first object that contains tabs to hide, for example, **Vlocity Actions**.
    - Click **Edit**.
    - In the Tab Settings section, select **Tab Hidden**.
        
        ![Under Tab Settings, Tab Hidden is selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_profiles_tabsettings_hidden.jpg)
    - Click **Save**.