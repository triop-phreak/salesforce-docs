---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0a26a4d0627b4de73aef307504873c7c54ca883a63ecb149c600aaaebd230e7
title: Record Home Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/recordHomeTemplate/aura-record-home-template.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-record-home-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 886e071021ebf0bcfafed2284875a87084b2ffcd417f995b39f2a55791fb927e
products:
  - Salesforce Platform
---
# Record Home Template

**`lightning:recordHomeTemplate`**

Enables a component to be used as a flexipage page template for the RECORD_PAGE page type.

**For Use In**

Lightning Experience


**Develop**


Implement the `lightning:recordHomeTemplate` interface to enable your component to be used as a custom Lightning page template for object record pages. This interface has no effect except when used within Lightning Experience.

Components that implement this interface appear in the Custom Templates section of the Lightning App Builder new page wizard for record pages.

Each template component should implement only one template interface. Template components shouldn’t implement any other type of interface, such as `flexipage:availableForAllPageTypes` or `force:hasRecordId`. A template component can’t multi-task as a regular Lightning component. It’s either a template, or it’s not.

For more information, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_template_component.htm).



**Specifications**

![No specifications to show](https://developer.salesforce.com/media/no-specs.png)


