---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff63ba5983eb2d63a2b74428a217cc9b9b392a7c48cb26a4a4bf0362aa402f25
title: Add a Custom LWC that Extends the Omniscript Base Mixin (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_a_custom_lwc_that_extends_the_omniscript_base_mixin.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_custom_lwc_that_extends_the_omniscript_base_mixin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4792e0325709a3e36afe75cb81a05901eeb64fc82382eda88ba8a99dbadeaac
description: "For the managed package runtime, to add a custom Lightning web component to a Custom LWC element:"
products:
  - Omnistudio
release: "264"
---
# Add a Custom LWC that Extends the Omniscript Base Mixin (Managed Package)

For the managed package runtime, to add a custom Lightning web component to a Custom LWC element:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Enable custom Lightning web components to interact with Omniscript by extending the OmniScriptBaseMixin component. Custom Lightning web components extending the OmniScriptBaseMixin cannot extend an Omniscript element's component. For more information on the OmniScriptBaseMixin, see [Extend the OmniScriptBaseMixin Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_the_omniscriptbasemixin_component.htm&release=264.0.0&type=5 "For the managed package runtime, enable a custom Lightning web component to interact with an Omniscript by extending the OmniScriptBaseMixin component. The OmniScriptBaseMixin includes methods to update an Omniscript's data JSON, pass parameters, and more.")

1. Drag a **Custom LWC element** from Inputs into the canvas.
2. In the **Lightning Web Component Name** field, enter the name of a component that extends the OmnIScriptBaseMixin.
3. (Optional) Expand the **Custom Lightning Web Components Properties** section and click **Add New Option**.
4. (Optional) In the **Property Name** field, enter the name of a property that is defined in the custom Lightning web component.
5. (Optional) In the **Property Source** field, enter a string or a merge field.
6. Save and Activate the Omniscript.
7. Click **Preview** to preview the Omniscript.