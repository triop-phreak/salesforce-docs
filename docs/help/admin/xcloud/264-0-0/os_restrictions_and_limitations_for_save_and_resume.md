---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e29f2f8d80462790c47a0f4f4d8e16493b45f1ca344a3e1473a6d1ae44d01980
title: Restrictions and Limitations for Save and Resume (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_restrictions_and_limitations_for_save_and_resume.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_restrictions_and_limitations_for_save_and_resume.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a507447db9994785100e1c61955695889a01875e93542e673fcd62c38c16224d
description: For the managed package runtime, restrictions and limitations exist for saving and resuming Omniscripts. Some configurations do not support save and resume. Some users are not allowed to perform save and resume, and some users require certain permissions to use the feature.
products:
  - Omnistudio
release: "264"
---
# Restrictions and Limitations for Save and Resume (Managed Package)

For the managed package runtime, restrictions and limitations exist for saving and resuming Omniscripts. Some configurations do not support save and resume. Some users are not allowed to perform save and resume, and some users require certain permissions to use the feature.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The save for later feature isn't supported in these cases:

- _Embedded OmniScripts._ When an Omniscript is included in a custom Lightning web component, the outer Omniscript does not save the inner Omniscript.
- _Child (reusable) Omniscripts._ When a child Omniscript is included in a parent Omniscript, only the steps and actions from the child Omniscript are copied to the parent Omniscript. All configurations, such as save for later and custom styles, are based on the parent Omniscript. They are not copied from the child Omniscript to the parent Omniscript.
- _Set error._ Because set error is not saved in the JSON data, it is not saved in the Saved Session (**OmniScriptInstance\_\_c**) object.
- _Guest users and Experience Cloud guest users._ Such users can't use Omniscript Saved Sessions because [security policies](https://help.salesforce.com/s/articleView?id=platform.networks_guest_policies_timelines.htm&type=5&language=en_US) prevent them from retaining ownership of records they create.

The save for later feature requires specific permissions in these cases:

- If a user updates an Omniscript and saves it for later, another user can’t access the saved Omniscript unless that user is granted the necessary permission.
- Users must have access to the **File Based Omniscript Name** field of an Omniscript Saved Session object to use save for later. Without this access, they can't save an Omniscript for later or resume an Omniscript that was previously saved for later.