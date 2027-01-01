---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1875d44f999c110de295ada2269a2b1a905d605aac01a53e8144b106856731dd
title: Override all Elements of an Omniscript Element Type with a Custom Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_standard_override_all_elements_of_an_omniscript_element_type_with_a_custom_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_standard_override_all_elements_of_an_omniscript_element_type_with_a_custom_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e9adfd3b7ad33991319101e8f5d6f86837adce7eed32cecbb859cae4ff24fcf
description: To override all elements of a type in an Omniscript, map the element to the custom Lightning web component. You can't directly drag these components to the Omniscript canvas and map them to their custom Lightning web component. These components include Step Chart, Save for Later Acknowledge, and Modal.
products:
  - Omnistudio
release: "264"
---
# Override all Elements of an Omniscript Element Type with a Custom Lightning Web Component

To override all elements of a type in an Omniscript, map the element to the custom Lightning web component. You can't directly drag these components to the Omniscript canvas and map them to their custom Lightning web component. These components include Step Chart, Save for Later Acknowledge, and Modal.

1. Create a custom LWC that extends the LWC and add the custom LWC to your Salesforce org. Here are the extendable components:
    - Step Chart: `omniscriptStepChart`
    - Save for Later: `omniscriptSaveForLaterAcknowledge`
    - Modal: `omniscriptModal`
2. From the Omniscript Setup, scroll to the Element Type to the LWC Component Mapping property and add mappings.
    
    1. Enter the element type that you want to customize.
        
        The element types include:
        
        - Step Chart: `StepChart`
        - Modal: `Modal`
        - Save for Later: `SaveForLaterAcknowledge`
    2. In the Lightning Web Component field, select your custom Lightning web component for the element type.
    3. Click **Add Mapping** to map another element type.
    
    ![Omniscript element type customization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omniscript_element_type_customization.png)
3. From the Setup panel, click **Edit Properties As JSON**, and add this property: `“useCustomLMS”: true`.
    
    This property enables customized components to communicate with the Omniscript standard runtime components.
4. To close the property editor, click **Close JSON Editor**.
5. Activate the Omniscript.
6. Click **Preview**.