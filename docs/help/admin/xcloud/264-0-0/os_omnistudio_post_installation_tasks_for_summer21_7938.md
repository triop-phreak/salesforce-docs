---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfc85e9d63bfa1acc94b81c6d65db50479d324ed8e80364b0074de3b9d8a84ac
title: Omnistudio Post-Installation Tasks for Summer '21
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_post_installation_tasks_for_summer21_7938.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_post_installation_tasks_for_summer21_7938.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a906a3193200bee97ef24d1b3fe97cdf7e8de2bdb3582dc5a3eb99086de7e84
description: After you’ve installed the managed package, you must configure Remote Site Settings and assign Permission Sets to users.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Post-Installation Tasks for Summer '21

After you’ve installed the managed package, you must configure Remote Site Settings and assign Permission Sets to users.

For details about the licenses associated with the permission sets, see [Omnistudio Permission Sets](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses_mp.htm&release=264.0.0&type=5 "Grant permissions to administrators to create and manage Omnistudio objects, such as Flexcards, Omniscripts, Integration Procedures, and Omnistudio Data Mappers. Grant consumers permission to view only Omniscript objects.").

Many of the post-installation tasks configure different levels of access for three types of users: designer, non-designer, and Digital Experience.

- Designers — Users that create and edit Omnistudio components.
- Non-designers — Users that run Omnistudio components but must not be able to create or edit them.
- Digital Experience — Users with Community access that run Omnistudio components but must not be able to create or edit them. See [Create Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_create_external_users.htm&type=5&language=en_US).

Post-installation tasks are as follows:

1. Assign the Org Default Lightning record page for the Flexcard Designer. See [Open a Flexcard in a Canvas Instead of the Record Page Detail](https://help.salesforce.com/s/articleView?id=xcloud.os_update_the_flexcard_object_s_default_lightning_record_page_to_access_the_flexcard_designer_43333.htm&type=5&language=en_US).
2. Add Remote Site Settings for Flexcards. See [Manually Update Remote Site Settings for Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_manually_update_remote_site_settings_for_flexcards_43272.htm&release=264.0.0&type=5 "Manually grant access to your org domains to enable LWC features such as Preview. When spinning a new org or new installation, the Tooling API calls necessary for LWC may fail if the Remote Site Setting page in your org does not include the URLs required. The required URLs are your org's lightning.force.com URL and the vf.force.com URL of the Visualforce page that contains the Flexcard Designer.").
3. Create permission sets for non-Experience users. See [Set Up Permissions for an Omnistudio Standard User](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_omnistudio_standard_user_permission_sets_6542_mp.htm&release=264.0.0&type=5 "A standard user must be able to view and design Omniscript components. To provide access to a standard user, you use profiles and permission sets.").
4. Create permission sets for Digital Experience users. See [Set Up Permissions for an Omnistudio Experience Cloud Site User](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_omnistudio_standard_permission_sets_for_experience_users_7169_mp.htm&release=264.0.0&type=5 "Provide users with access to public-facing Omnistudio components while retaining object- and field-level security.").