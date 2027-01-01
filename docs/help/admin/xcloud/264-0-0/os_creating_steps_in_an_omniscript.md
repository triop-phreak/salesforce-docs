---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e8429a484cbfb32169344d95ea4540f0995e9c9abb67efb97f055537de24922
title: Creating Steps in an Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_creating_steps_in_an_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_creating_steps_in_an_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a306ff1f0a240a0bd8c6f1faefe8c08ada0e6a36d22789a9b83330230977f71b
description: For the managed package runtime, when creating the structure for an Omniscript, Steps should be used to create each "page" of the form. Users can navigate through Steps using Next and Previous buttons. You can enable field validation for a Step, which means that all required fields on the Step must be completed in order to move forward. Conditionally display elements by applying conditional views to steps. This enables you to create one Omniscript that offers different experiences based on the user's responses.
products:
  - Omnistudio
release: "264"
---
# Creating Steps in an Omniscript (Managed Package)

For the managed package runtime, when creating the structure for an Omniscript, Steps should be used to create each "page" of the form. Users can navigate through Steps using Next and Previous buttons. You can enable field validation for a Step, which means that all required fields on the Step must be completed in order to move forward. Conditionally display elements by applying conditional views to steps. This enables you to create one Omniscript that offers different experiences based on the user's responses.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To create a Step:

1. From the Visual Designer, expand the Group section located under the Available Components.
2. Drag a Step element into the Structure.
3. Enter a name for the Element.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    The Element Name must be unique and cannot contain the following characters:
    
    - single quotes (')
    - double quotes (")
    - pipe (|)
    - colon (:)
    - percent sign (%)
    - spaces
4. In the **Label** field, enter a display name for the Step.
5. Check **Validation Required** if all required fields contained in the step must be entered before the user is permitted to go to the next step. Refer to [Common Omniscript Element Properties Definitions](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions.htm&release=264.0.0&type=5 "For the managed package runtime, each element also includes an extensible Property set that's specific to the type of element. Use the Properties pane on the Designer to edit these properties. Some common element properties aren’t available in certain elements.") for information on additional fields.
6. To add elements inside the step, see [Adding Elements to a Step (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_elements_to_a_step.htm&release=264.0.0&type=5 "For the managed package runtime, after creating the structure of an Omniscript, drag the desired elements into the structure.").