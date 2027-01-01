---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63eceeee457c04edfc8c01b9cf1b33276bbc4f0dbf19f264ea95779b7906e27d
title: Considerations for Screen Component Styling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_considerations_applying_style_properties_to_screen_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_considerations_applying_style_properties_to_screen_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e77b181bfa6dffb51a53bcec53d7c1c663cb93f68f1391e19716c80f160ce57b
description: Before you change the width and vertical alignment of screen components, be mindful that the style settings aren't responsive to screen size. Also understand how to lay out components of different heights and when to use sections and blank Display Text components.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Screen Component Styling

Before you change the width and vertical alignment of screen components, be mindful that the style settings aren't responsive to screen size. Also understand how to lay out components of different heights and when to use sections and blank Display Text components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Styling Considerations

- Screen element style customizations don’t appear when you open a screen flow on a record page using a quick action. However, these flows still support style customization for individual screen components.
- Flow screen components inherit styling and layout from the hosting site. As a result, the same screen flow can look different on an Aura Experience Cloud site than on a Lightning Web Runtime site. However, the information shown and the underlying functionality are identical across sites.

## Width and Vertical Alignment

- Component width and vertical alignment aren't responsive to screen size. For example, if you set your component width to 3 of 12, it stays at that width even on full-sized screens.
- To move components to the next line on the screen, either add them to their own sections or use blank Display Text components.
- When you apply width and vertical alignment settings to a Repeater component, the settings apply to the Repeater instance, not to the entire Repeater container.
- If a component is taller than the components next to it, shorter components don't stack vertically. Instead, the shorter components move to the next row. For example, after arranging the Address and Date & Time components side by side, the next Text component appears below the Address component.
    
    ![The Style tab in the screen properties editor, where the width of the Address component is 6 or 12 (Half Width)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_style_considerations.png)

#### See Also

- [Customize Component and Field Layout in Screen Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_customize_component_and_field_layout_in_screen_flows.htm&language=en_US)
- [Flow Screen Display Component: Repeater](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_repeater.htm&language=en_US)
- [Flow Screen Output Component: Section](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_section.htm&language=en_US)