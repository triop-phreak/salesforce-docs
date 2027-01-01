---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c233bfe3e5be1948a6e33e35ce604e157a4893f3777cbac9a6b3b1983ac9e11
title: Map an Element Type to a Custom Lightning Web Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_map_an_element_type_to_a_custom_lightning_web_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_map_an_element_type_to_a_custom_lightning_web_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6e1d0cef4d51ab3c7b4fb210c8d22bc56588f5f2ca9e23d320183a355c9764b
description: For the managed package runtime, override all elements of one type with a custom Lightning web component by mapping the element type to the Custom LWC. The custom Lightning web component must extend the element type's Lighting web component. For example, to override all of the Text elements in the Omniscript, the custom component must extend the OmniScriptText component.
products:
  - Omnistudio
release: "264"
---
# Map an Element Type to a Custom Lightning Web Component (Managed Package)

For the managed package runtime, override all elements of one type with a custom Lightning web component by mapping the element type to the Custom LWC. The custom Lightning web component must extend the element type's Lighting web component. For example, to override all of the Text elements in the Omniscript, the custom component must extend the OmniScriptText component.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For more information about extending an Omniscript element's Lightning web component, see [Extend an Omniscript Element's Lightning Web Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_an_omniscript_element_s_lightning_web_component.htm&release=264.0.0&type=5 "For the managed package runtime, add custom behavior and styling to an Omniscript element while maintaining its core functionality. Replace an Omniscript element’s Lightning web component with a component that re-creates its properties and adds new ones.").

1. From the Omniscript's Script Configuration, find the Element Type To LWC Component Mapping property, and click **New Mapping**.
2. In the Element Type field, enter the element type that the custom component overrides. For more information on element types you can choose, see [Override all Elements of an Omniscript Element Type with a Custom Lightning Web Component](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_override_all_elements_of_an_omniscript_element_type_with_a_custom_lwc.htm&type=5&language=en_US).
3. In the Lightning Web Component field, enter the name of the custom component that overrides the element type.
4. Save and activate the Omniscript.
5. To preview the Omniscript, click **Preview**.