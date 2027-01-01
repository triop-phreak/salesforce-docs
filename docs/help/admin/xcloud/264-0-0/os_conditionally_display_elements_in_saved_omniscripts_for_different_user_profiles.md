---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1346801473cf520482983634847d29f58a234ce94bc0041105804a31c0daa5d
title: Conditionally Display Elements in Saved Omniscripts for Different User Profiles (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_conditionally_display_elements_in_saved_omniscripts_for_different_user_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_conditionally_display_elements_in_saved_omniscripts_for_different_user_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16d5b57cca154a4a7976f37b5a8e1164d4248211802fa15ad26543f6d09a6f27
description: For the managed package runtime, beginning with Vlocity Spring '18, a user's saved Omniscript instance can be opened by another user.
products:
  - Omnistudio
release: "264"
---
# Conditionally Display Elements in Saved Omniscripts for Different User Profiles (Managed Package)

For the managed package runtime, beginning with Vlocity Spring '18, a user's saved Omniscript instance can be opened by another user.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

When the Omniscript resumes, it uses the profile of the current user. Conditions on elements can determine whether the user has access to the element. For example, an agent may see data that does not display to customers.

1. In an element's Conditional View property, click **Add Condition**.
2. In the first field, enter userProfile.
3. In the second field, enter the name of a User Profile. For example, System Administrator.
    
    The following figure shows settings for an element that displays only to call center agents.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/profile_condition.png)