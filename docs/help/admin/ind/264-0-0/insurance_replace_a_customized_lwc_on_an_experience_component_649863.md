---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a88513983e717569f1885d3e0845e76c18c5bf50e6ff4697f90234e52f8b9b8
title: Replace a Customized LWC on an Experience Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_replace_a_customized_lwc_on_an_experience_component_649863.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_replace_a_customized_lwc_on_an_experience_component_649863.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30e3a71fc4ab49a6a82e1d62dfebddccf34e2be57c7e3803ab4172462cdb4f76
description: Some Experience components call Lightning Web Components (LWCs). If the LWC is actually part of another experience component you customized, you need to remove the old LWC and add the customized one to the FlexCard of the component you're working on.
products:
  - Insurance
release: "264"
---
# Replace a Customized LWC on an Experience Component

Some Experience components call Lightning Web Components (LWCs). If the LWC is actually part of another experience component you customized, you need to remove the old LWC and add the customized one to the FlexCard of the component you're working on.

Here's where you are in the process of customizing your Experience component:

![Illustrates the component customization flow with the seventh step highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/customizeportalcomponents_replacelwc.png)

Before You Begin:

- Deactivate and customize the FlexCard that corresponds to the Custom LWC you need. To learn how, see [Customize a Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_customize_a_component_649791.htm&release=264.0.0&type=5 "To customize an Experience component, you can make changes to the FlexCard for that component. Changes can include adding elements, making changes to the existing element, and removing elements.").
- Reactivate the FlexCard so it generates a new Custom LWC.

1. On the card you're working with, click **Deactivate**.
2. On the left pane, select the **Custom LWC** element.
    
    The designer automatically shifts the right pane to the **Properties** tab.
3. In **Custom LWC Name**, click the dropdown arrow and select the LWC you want to use.
4. Under **Attributes**, click **\+ Add** to add any key/value pairs for attributes the LWC will use.
5. Click **Activate**.

As the component activates, a new LWC is generated.

[Add Customized Components to the Site](https://help.salesforce.com/s/articleView?id=ind.insurance_add_customized_components_to_the_site_649927.htm&release=264.0.0&type=5 "When you customize Experience components (or create new ones), you need to add them to your experience site so your end users can see them.")