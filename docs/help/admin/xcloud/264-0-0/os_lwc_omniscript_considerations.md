---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c20510dd95e9d8698f0744a36e35d5ce9ba787fc02a7b561ac9385cb01a90af
title: Angular Features Not Supported in Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_lwc_omniscript_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_lwc_omniscript_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e1c15f8452db0e1d71567bae21d1363259642fc841b99b93df0f04d1f159951
description: For the managed package runtime, beginning with the Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19 releases, Vlocity supports the Salesforce Lightning Web Component programming model.
products:
  - Omnistudio
release: "264"
---
# Angular Features Not Supported in Omniscripts (Managed Package)

For the managed package runtime, beginning with the Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19 releases, Vlocity supports the Salesforce Lightning Web Component programming model.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

LWC Omniscripts do not support all of the elements, functionalities, and deployment options that Angular Omniscripts support. For information on new features that are exclusive to LWC Omniscripts and newly supported elements and properties, see [LWC Omniscript Changes and Enhancements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_lwc_omniscript_changes_and_enhancements.htm&release=264.0.0&type=5 "For the managed package runtime, beginning with the Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19 releases, Vlocity supports the Salesforce Lightning Web Component programming model.").

## Permanently Unsupported

The elements and functionalities in this section are permanently unsupported in LWC Omniscripts.

## Unsupported Elements

- [Done Action](https://help.salesforce.com/s/articleView?id=xcloud.os_done_action.htm&release=264.0.0&type=5 "For the managed package runtime, the Done Action ends the Omniscript and returns the user either to where the script was launched or a custom URL. This page explains the settings to configure for the Done Action.") - The Done Action has been replaced with the [Navigate Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action.htm&release=264.0.0&type=5 "For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element.")
- [Filter Block](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_group_elements.htm&release=264.0.0&type=5 "For the managed package runtime, this page contains a table explaining the available Omniscript elements listed under the Groups section.")
- [Headline](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_display_elements.htm&release=264.0.0&type=5 "For the managed package runtime, understand the Omniscript elements in the Display section.")
- [Input Block](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_group_elements.htm&release=264.0.0&type=5 "For the managed package runtime, this page contains a table explaining the available Omniscript elements listed under the Groups section.")
- [Post to Object Action](https://help.salesforce.com/s/articleView?id=xcloud.os_posting_data_to_the_application_object_using_the_post_to_object_action.htm&release=264.0.0&type=5 "For the managed package runtime, you can submit an Omniscript directly to the Vlocity Application object using the Post to Object Action Element. The Vlocity Application object enables an in-progress Omniscript to be stored and resumed later. The Omniscript can be resumed by the original user, reviewed, or approved. This can either be a button on a Step or a remote action that runs between Steps. The entire JSON, including attachments, submits.")
- Review Action
- Selectable Items
- Submit Action
- Click Tracking
- Console Tab Title and Icon

## Unsupported Functionality

Angular Omniscript's **Cart Component** functionality is permanently unsupported.