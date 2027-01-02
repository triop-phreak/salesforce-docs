---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 581a81afa0d1d6b76b4091c17096a0e4a86549cb5d6f76538347aa43f41e00c9
title: Personalization Target Developer and Group Names
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-personalization-names.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-personalization-names.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67982be65a7c136ddab8f8a1c3354bb259ca084122fe08a63083b505b5ca3c53
products:
  - Experiences
---

# Personalization Target Developer and Group Names

Determine the developer name and group name for your experience variation targets when using Connect REST API or Metadata API to personalize your Experience Builder site.

For the [Target Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_target_input.htm) request body of Connect Rest API or the PersonalizationTargetInfo subtype of the [Audience](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_audience.htm) metadata type, you must specify:

-   The target group name in the `groupName` property
-   The target developer name in the `targetValue` property

To determine these names, you have to copy property values from several JSON files in the site’s ExperienceBundle folders.

![ExperienceBundle folders](https://developer.salesforce.com/media/communities-dev/migrate_experiencebundle_structure.png)

The way you determine these values varies depending on whether you’re targeting [page variations](#page-variations), [branding sets](#branding-sets), [component visibility](#component-visibility), or [component attributes](#component-attributes).

## Page Variations

To determine the group name and developer name for a page variation, open the relevant route file and the corresponding view file. For example, open the Home.json file in the routes folder and the Home.json file in the views folder.

**Group Name**

**Format:** `route.id`, where _route.id_ is the `id` property of the route JSON file.

**Example:** `63d9b8fe-99fc-4f54-b784-5034e09a6670`

![Page variations group name](https://developer.salesforce.com/media/communities-dev/personalization_var1.png)

**Developer Name**

**Format:** `route.label_view.label_Page`, where:

-   _route.label_ is the `label` property of the route JSON file.
-   _view.label_ is the `label` property of the view JSON file.

**Example:** `Home_Gold_Home_Page`

![Page variation developer name](https://developer.salesforce.com/media/communities-dev/personalization_var2.png)

## Branding Sets

To determine the group name and developer name for a branding set, open the relevant branding set file and the corresponding theme file. For example, in a Customer Service site, open the customerService.json file in the themes folder and the customerService.json file in the brandingSets folder.

**Group Name**

**Format:** `theme.id$#$Branding`, where _theme.id_ is the `id` property of the theme JSON file.

**Example:** `70ebee67-0fca-421e-ac32-12879ee55936$#$Branding`

![Branding set group name](https://developer.salesforce.com/media/communities-dev/personalization_brand1.png)

**Developer Name**

**Format:** `theme.developerName_brandingSet.label_Branding`, where:

-   _theme.developerName_ is the `developerName` property of the theme JSON file.
-   _brandingSet.label_ is the `label` property of the branding set JSON file.

**Example:** `service_Customer_Service_Branding`

![Branding set developer name](https://developer.salesforce.com/media/communities-dev/personalization_brand2.png)

## Component Visibility

To determine the group name and developer name for component visibility, open the view file that contains the component. For example, open the Home.json file in the views folder.

**Group Name**

**Format:** `view.id$#$component.id`, where:

-   _view.id_ is the `id` property of the view JSON file.
-   _component.id_ is the `id` property of the component in the view JSON file.

**Example:** `f8c9b721-0a1d-45bb-954f-3277a0501892$#$823cb1c0-697f-4b33-8fa4-a925aef98cf7`

![Component visibility group name](https://developer.salesforce.com/media/communities-dev/personalization_vis1.png)

**Developer Name**

**Format:** `view.label_componentName_Component`, where:

-   _view.label_ is the `label` property of the view JSON file.
-   _componentName_ is the name of the component in Experience Builder (not in the JSON file).

**Example:** `Home_Headline_Component`

![Component visibility dev name](https://developer.salesforce.com/media/communities-dev/personalization_vis2.png)

**note:** If necessary, you can add a numeric value to the developer name to make it unique. For example, `Home_Page_Rich_Content_Editor_Component1`.

## Component Attributes

For component attributes, the group and developer names vary depending on whether the component is in the view body or in the header or footer of a theme layout.

***Components in the View Body***

To determine the group and developer names for a component in the view body, open the view file that contains the component. For example, open the Home.json file in the views folder.

**Group Name**

**Format:** `view.id$#$component.id`, where:

-   _view.id_ is the `id` property of the view JSON file.
-   _component.id_ is the `id` property of the component in the view JSON file.

**Example:** `f8c9b721-0a1d-45bb-954f-3277a0501892$#$823cb1c0-697f-4b33-8fa4-a925aef98cf7`

![Component visibility group name](https://developer.salesforce.com/media/communities-dev/personalization_vis1.png)

**Developer Name**

**Format:** `view.label_componentName_Component_Properties`, where:

-   _view.label_ is the `label` property of the view JSON file.
-   _componentName_ is the name of the component in Experience Builder (not in the JSON file).

**Example:** `Home_Headline_Component_Properties`

![Component visibility dev name](https://developer.salesforce.com/media/communities-dev/personalization_vis2.png)

**note:** If necessary, you can add a numeric value to the developer name to make it unique. For example, `Home_Page_Rich_Content_Editor_Component1`.

***Components in the Header or Footer***

To determine the group and developer names for a component in the header or footer of a theme layout, open the theme file that contains the component. For example, in a Customer Service site, open the customerService.json file in the themes folder.

**Group Name**

**Format:** `themeLayout.id$#$component.id`, where:

-   _themeLayout.id_ is the `id` property of the layout that contains the component.
-   _component.id_ is the `id` property of the component in the layout.

**Example:** `06ce2db9-2c79-4ccc-9ca8-94c7b50efb6b$#$c55d1908-fe6b-47e8-b41e-70ad05aeb490`

![Component attributes group name](https://developer.salesforce.com/media/communities-dev/personalization_attrib1.png)

**Developer Name**

**Format:** `themeLayout.label_componentName_Component_Properties`, where:

-   _themeLayout.label_ is the `label` property of the layout that contains the component.
-   _componentName_ is the name of the component in Experience Builder (not in the JSON file).

**Example:** `Default_Navigation_Menu_Component_Properties`

![Component attributes developer name](https://developer.salesforce.com/media/communities-dev/personalization_attrib2.png)

**See Also**  


-   [*Metadata API Developer Guide*: Audience](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_audience.htm)
-   [*Connect REST API Developer Guide*: Target Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_target_input.htm)

