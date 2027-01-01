---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bebb55b299dacfe47e18c01fe9dd36107d5a86dd253c2edb20c6f8c38a859e73
title: How JavaScript and Lifecycle Hooks Work in Web Experience Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_template_javascript.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_javascript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6106b57b062466eae8925c871cad115df6f39cd6449f2cb0d5aefb31449b78a0
description: Add custom behavior to personalized web content with optional lifecycle hooks that prepare content, add interactions, and clean up custom changes.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# How JavaScript and Lifecycle Hooks Work in Web Experience Templates

Add custom behavior to personalized web content with optional lifecycle hooks that prepare content, add interactions, and clean up custom changes.

Use a Handlebars with JavaScript experience template to add custom website behavior, such as navigation controls for a recommendation carousel. The template supports HTML only or HTML with JavaScript.

## Template Content

Choose template content based on the experience that you want to deliver.

- **HTML only** provides personalized content without custom JavaScript behavior.
- **HTML and JavaScript** combine personalized content with interactions, such as carousel controls for a product list.

Handlebars defines the HTML structure and includes values from template variables. CSS styles the content. JavaScript adds behavior. For example, HTML creates recommendation cards, and JavaScript sets up carousel navigation.

For authoring steps, see [Create an Experience Template](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_create.htm&release=264.0.0&type=5 "Create an experience template from scratch or start with a global template. For a web experience, define the content and variables it uses. If the selected template type supports JavaScript, you can also add behavior for the rendered content."). To use the template on your website, see [Use Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_use_predefined_templates.htm&type=5&language=en_US).

## Lifecycle Hooks

The **JavaScript** tab supports three optional lifecycle functions, also called hooks. A hook runs code at a specific stage of the experience. Include only the hooks that the experience requires. Each hook has a different purpose.

For HTML-based experiences, the hooks have access to personalization context, including the target HTML element, personalized content, and campaign metadata. Use this context to work with the current experience. For personalization context, promise handling, rendering errors, and a JavaScript example, see [JavaScript Lifecycle Hooks for Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/javascript-lifecycle-hooks-web-experience-templates.html).

   
| Hook | Purpose | When It Runs | Example Uses |
| --- | --- | --- | --- |
| `preRender()` | Prepares the experience before rendering | Before the personalized content is injected into the page | Fetch external content, prepare or enrich template values, or set up state for `postRender()`. |
| `postRender()` | Adds behavior to the rendered experience | After the personalized content is injected into the page | Add event listeners, initialize a carousel or video player, or start an animation. |
| `revert()` | Cleans up effects introduced by custom JavaScript | In Web Personalization Manager, when an active preview is canceled, the editor panel is closed while a preview is running, the editor panel is hidden, or a brand-new, empty decision is selected | Remove event listeners, clear timers, cancel unfinished requests, or restore changes made by custom code. |

For a recommendation carousel, preparation code can retrieve additional product content, interaction code can set up navigation controls, and cleanup code can remove event listeners and stop timers.

## Experience Cleanup

In Web Personalization Manager, the `revert()` hook runs when you cancel an active preview, close the editor panel while a preview is running, hide the editor panel, or select a brand-new, empty decision. Use the `revert()` hook to clean up effects introduced by custom JavaScript.

Defining a `revert()` hook doesn't automatically undo custom changes. Use the hook's cleanup code to remove the effects introduced by custom JavaScript, such as event listeners, timers, unfinished requests, and changes to page elements outside the template's HTML.

## Validate JavaScript Behavior

A JavaScript promise represents work that finishes later, such as fetching external content. A successful preview status alone doesn't confirm that this asynchronous work finished successfully. Check the content and interactions on the target website, not just the preview status.

Preview the experience on the target website before publishing. Check these aspects of the experience.

- **Content:** Personalized content shows the expected values.
- **Interactions:** Custom behavior, such as carousel navigation, works as intended. Check interactions that depend on asynchronous work after that work finishes.
- **Cleanup:** If the template includes a `revert()` hook, its code removes the event listeners, timers, and page changes that it's intended to clean up when the hook runs.

If the editor reports a syntax error, check the highlighted code for missing or misplaced characters, such as brackets, quotes, or commas. Editor acceptance and successful preview status don't replace testing the content and JavaScript behavior on the website.

For the preview procedure, see [Preview the Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_preview_the_experience.htm&type=5&language=en_US).

#### See Also

- [How Variable Mapping Works in Handlebars with JavaScript Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_variable_mapping.htm&release=264.0.0&type=5 "Variables map Personalization Content Schema fields to template content, so your template code doesn't depend on source field names.")
- [Output Data Paths and Resolved Data in Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_output_data_path.htm&release=264.0.0&type=5 "Output data paths shape the data object that your template and JavaScript hooks use, so you can change source fields without editing template code.")
- [Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template.htm&release=264.0.0&type=5 "An experience template defines how personalized content is presented. For web experiences, a template can use HTML, CSS, and template variables to present content returned by a personalization decision. A Handlebars with JavaScript template can also add behavior, such as interactive controls for a product carousel.")
- [Use Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_use_predefined_templates.htm&release=264.0.0&type=5 "You can use custom experience templates to add your personalized content to the website, or replace existing content with personalized options. Experience templates offer the benefits of reuse and extensive styling flexibility, enabling you to customize a wide range of attributes efficiently. Experience templates also provide faster creation, support for personalization features like product recommendations, and greater stability, especially on complex pages.")
- [Preview the Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_preview_the_experience.htm&release=264.0.0&type=5 "After creating personalized content, you can use the Web Personalization Manager to preview the content from the perspective of specific site visitors. The preview function helps ensure a consistent and engaging personalized experience before publishing.")
- [JavaScript Lifecycle Hooks for Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/javascript-lifecycle-hooks-web-experience-templates.html)