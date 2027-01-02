---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7435c1cfd90003e4445934f1e03cf4f13d468c8f49dc4fd53a989269ec4bb4e2
title: Considerations and Limitations for Custom Property Types and Editors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-experience-cloud-considerations-limitations.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-considerations-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54e80773cfc2b9f11d9937bfca837dfb28bd291f30510b3371a9433afbaff3c5
products:
  - Salesforce Platform
---
# Considerations and Limitations for Custom Property Types and Editors

Before you create a custom property type or editor, review these limitations and known issues.

You can create custom property types and property editors only for custom Lightning web components in Experience Builder sites. You can't create them for Aura components.

For more information about Experience Builder, see [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=sf.community_designer_overview.htm&type=5) in Salesforce Help. For more information about LWR sites, see the [LWR Sites for Experience Cloud](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/intro.htm) developer guide.

When you include a custom property type or editor in a Lightning web component, the component's `js-meta.xml` file has these limitations.

- You can use custom property types and property editors only in Lightning web components that target `lightningCommunity__Default`. You can't use them in components that target `lightningCommunity__Page_Layout`, `lightningCommunity__Theme_Layout`, or other targets that are unrelated to Experience Builder. If you do, deployment of the component fails.
- If a property references a custom property type or Lightning type (for example, `<property name="myProperty" type="c__customType" />`), you can't specify these attributes in the property. If you do, deployment fails.
  - datasource
  - max
  - min
  - placeholder
- If a property references a custom property editor, you can specify `screenResponsive="true"` for that property. However, in the component property panel, the screen-responsive icon doesn't automatically appear next to that property's label. If you want this icon to be visible next to your custom property editor, add the icon manually.
- Certain features aren't exposed in the new Lightning Types Setup user interface. If you create and deploy a custom `LightningTypeBundle` via Metadata API with these unsupported features, use Metadata API when you update them. Otherwise, some of the unsupported features can disappear.

For more information on the `js-meta.xml` file, see [XML Configuration File Elements](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.reference_configuration_tags).

When a custom property editor or type is invalid, an error message appears in the component property panel in Experience Builder.

![Error message in component property panel](https://developer.salesforce.com/media/use-experience-cloud-error-message.png)

You can find more details on the error's cause in the browser console.

**note:** Custom property types originally were created with `ExperiencePropertyTypeBundle` but are now created with `LightningTypeBundle`. To update those older custom property types, follow the steps in [Migrate from ExperiencePropertyTypeBundle to LightningTypeBundle](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-migrate-experiencepropertytypebundle.md).

Unlike with `ExperiencePropertyTypeBundle`, you can make updates to `LightningTypeBundle`. If the update contains no breaking changes, you can make the update even when the bundle is referenced by a component that's in use in a site or managed package.

However, `LightningTypeBundle` doesn't support custom layouts. If you used `ExperiencePropertyTypeBundle` to create a custom layout in an older component, replace that layout with a supported standard layout.

**See Also**

- _Salesforce Help_: [Considerations for Custom Lightning Types](https://help.salesforce.com/s/articleView?id=platform.lt_consider_limit.htm&type=5)
- [Create a LightningTypeBundle](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-create-lightningtypebundle.md)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.reference_configuration_tags)
- [Standard Definitions for Layouts](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-standard-layouts.md)
