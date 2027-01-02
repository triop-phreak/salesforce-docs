---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb9340d3fece019d332455edc04e006df0486079f14f773afc8d7c12a4ad2782
title: App Home Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/appHomeTemplate/aura-app-home-template.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-app-home-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d527eecad96012bd8b442d932e84edcdbd360ff7041bfd2669efd183aba05c2
products:
  - Salesforce Platform
---
# App Home Template

**`lightning:appHomeTemplate`**

Indicates the component can be used as a flexipage page template for the APP_PAGE page type.

**For Use In**

Lightning Experience, Salesforce Mobile App


**Develop**


Implement the `lightning:appHomeTemplate` interface to enable your component to be used as a custom Lightning page template for pages of type App Page. This interface has no effect except when used within Lightning Experience and the Salesforce app.

Components that implement this interface appear in the Custom Templates section of the Lightning App Builder new page wizard for app pages.

Each template component should implement only one template interface. Template components shouldn’t implement any other type of interface, such as `flexipage:availableForAllPageTypes` or `force:hasRecordId`. A template component can’t multi-task as a regular Lightning component. It’s either a template, or it’s not.



**Specifications**

![No specifications to show](https://developer.salesforce.com/media/no-specs.png)


