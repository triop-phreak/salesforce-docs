---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 041d44048ba62e01c9735b23a5f0eaa453a24df0c05c38dd72263189d471f54e
title: Custom Interface and Template Configuration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/custom-interface-template-configuration.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/custom-interface-template-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 127a3200387be3c0e270a0d58e36615d02c64b9cd1a4709a29cc17c2fb4f14e0
products:
  - Salesforce Personalization
---
# Custom Interface and Template Configuration

The Gears configuration system enables the development of custom interface configurations to users of the Marketing Cloud Personalization UI. With this system, a Gear developer can tailor the setup interface for business requirements. These custom interface configurations can be used in the development of Personalization Campaign Templates as well as configuration screens within the Gears system.

## Configurable types

The following Gear types support configuration:

- GearLifecycle
- SegmentExporter
- UserSegmentRule
- AccountSegmentRule
- ContextualRule
- CampaignTemplate

The specification of configuration inputs is done by adding properties to the configurable component. Configuration types can also be shared with CampaignTemplate gears so that templates can use the configuration objects from gears providing campaign services. For example, the `RecommendationConfiguration` class provides the user interface for users to configure the use of calls to the recommendation service.

## Configuration Properties

Configurable types have child properties that are rendered into the UI in the order they display in the page. Property types define the inputs that are rendered. The following example defines a single text input box with the Title "Simple Property". Titles of form fields are automatically converted from camel case to title case.

```typescript
export class SimpleTemplate implements CampaignTemplate {
  simpleProperty: string;
}
```

![Simple Property](https://developer.salesforce.com/docs/media/interface-template-configuration/SimpleProperty.png)
