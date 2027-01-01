---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54c6736339c8a5d15e11e4eef66dc003a1587f3274e70520f3a055c51e9d2175
title: Configure Custom Object Permissions for Community Profiles (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_custom_object_permissions_for_community_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_custom_object_permissions_for_community_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45c8be455a6e53cff564b1ecea0eb6cf841f5e5c036c9606168266f89d01eed8
description: For the managed package runtime, configure custom object permission to ensure that your users see Flexcards on Experience Builder sites. Give access to the necessary objects.
products:
  - Omnistudio
release: "264"
---
# Configure Custom Object Permissions for Community Profiles (Managed Package)

For the managed package runtime, configure custom object permission to ensure that your users see Flexcards on Experience Builder sites. Give access to the necessary objects.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

See [Configure Community Profiles for Flexcards (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_community_profiles_for_flexcards.htm&release=264.0.0&type=5 "For the managed package runtime, ensure that your users see Flexcards on Experience Builder sites by configuring user profile settings. Enable the appropriate interface first. Then configure custom object permissions and Apex class access.").

Before You Begin

- Ensure that you're using the Original Profile Interface. See [Disable Enhanced Profile User Interface (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_disable_enhanced_profile_user_interface.htm&release=264.0.0&type=5 "For the managed package runtime, enable the appropriate interface before configuring Community profile settings that ensure that your users see Flexcards on Experience Builder site. Use the Original Profile Interface.").

1. From Setup, type Users in the Quick Find box and click **Profiles**.
2. Find the profile for the users who will be accessing the Experience Builder site and click **Edit**.
3. Scroll to the Custom Object Permissions section.
4. Check **View All Records** for the following objects:
    
    - Vlocity Actions
    - Vlocity Cards
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    You can't change Custom Object Permissions for any of the default profiles. For these profiles, the checkboxes in this section are not selectable.
5. Click **Save**.

What’s next: If you haven't already, [Grant Apex Class Access to a Community Profile (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_grant_apex_class_access_to_a_community_profile.htm&release=264.0.0&type=5 "For the managed package runtime, configure Apex class access to ensure that your users see Flexcards on Experience Builder sites. Give access to the necessary Apex classes.").