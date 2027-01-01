---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83353dcbc4c6a69b7e568d1e8632519a112ee4177756bbb5d7e6d2fa73b39633
title: Sample Template for Using Profile Data Merge Fields on a Website
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/sample-templates/profile-data-merge-fields-sample-template.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/profile-data-merge-fields-sample-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3a43e70e66249136254a0451493d5709306438e964bfadcdad3d3e011960cb1
products:
  - Salesforce Personalization
---
# Sample Template for Using Profile Data Merge Fields on a Website

A Profile Data personalization point returns selected values from a visitor's profile. An experience template copies those values into a JavaScript object on the page, where another tool can read them.

This example copies the visitor's first name to `window.profileData.FirstName`. It covers the three elements that the example requires: a content schema, a personalization point, and an experience template.

| SAMPLE CONFIGURATION      |                                                                      |
| ------------------------- | :------------------------------------------------------------------- |
| Personalization type      | Profile Data                                                         |
| Personalization attribute | `FirstName`                                                          |
| Merge field source        | First-name field on the root DMO of the real-time profile data graph |
| Merge field fallback      | Trailblazer                                                          |
| Experience template type  | Handlebars with JavaScript                                           |
| Template variable         | `ProfileName`                                                        |
| Page object               | `window.profileData`                                                 |

## Configure the Profile Data Content Schema

The content schema defines the attributes that the Profile Data response returns. Each attribute names an output value, and the decision specifies which profile field supplies that value.

You can adjust the personalization attribute labels to suit your use case. Typically, each attribute maps one-to-one to a profile data merge field that's configured on the decision.

1. Create a content schema with the **Profile Data** personalization type. See [Configure a Personalization Content Schema](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_configure.htm&type=5) for details.
2. Add a personalization attribute with an API name such as `FirstName`.

## Configure a Profile Data Personalization Point

The personalization point uses the Profile Data content schema, and its decision uses merge fields to fill each attribute with a value from the visitor's profile.

1. Create a Profile Data personalization point, and select the content schema that you configured. See [Configure a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_personalization_point_configure.htm&type=5) for details.
2. Add a decision to the personalization point, and configure merge fields for the personalization attributes defined on the content schema. See [Add a Decision to a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_add.htm&type=5) for details.

   In this example, set `FirstName` to a merge field that reads the first-name field from the root data model object (DMO) of the graph. Configure a fallback, such as `Trailblazer`, for when the source value is missing.

3. Activate the decision.

A Profile Data response contains only the merge fields configured on the decision. Sources can include direct attributes, segment memberships, related attributes, and calculated insights. Free-text attribute values aren't supported.

## Create the Experience Template

The experience template maps the response attribute to a template variable and uses JavaScript to write the value to the page. This template has no HTML, because its only job is to hand the data to the page.

1. In the Experience Templates workflow, select **Web**, the connected website, and **Handlebars with JavaScript** as the template type. Start from scratch.
2. Select the Profile Data content schema that you created earlier.
3. Add a variable with the output data path `ProfileName`. Map its content schema field to the `FirstName` response attribute. You can also populate variables from the content schema and adjust the output path. See [How Variable Mapping Works in Handlebars with JavaScript Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_variable_mapping.htm&type=5).
4. Leave the HTML editor empty.
5. In the JavaScript tab, paste this code.

```javascript
(context) => ({
  postRender() {
    window.profileData = {
      FirstName: context.data.ProfileName,
    };
  },
  revert() {
    delete window.profileData;
  },
});
```

This template takes the decision response that contains the profile data returned by the merge fields and writes it to a window object on the page. For more information about `postRender()` and `revert()`, see [JavaScript Lifecycle Hooks for Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/web-integration/javascript-lifecycle-hooks-web-experience-templates.md).

## Runtime Example

When the experience runs, the template creates the page object and fills it with the visitor's resolved profile values. Other scripts on the page can then read those values.

For example, after the experience runs for a visitor whose first name is Avery, the page object contains:

```javascript
window.profileData;
// { FirstName: "Avery" }
```

Read `window.profileData.FirstName` after `postRender()` runs. The hook creates the object and makes the value available on the page. Your website integration handles any further collection or transmission.

Reserve `window.profileData` for this personalization point. If your site already uses that name, choose another one. Each execution replaces the object.

To expose more values:

1. Add personalization attributes to your content schema.
2. Configure merge fields for them on your decisions.
3. Map them to template variables.
4. Copy them into the object.

## Preview and Verify the Experience

Before you publish the experience, preview it in Web Personalization Manager (WPM) to confirm that the page object contains the expected values and is removed when the experience is reverted.

1. Preview the experience in WPM using a test profile with a known first name. See [Preview the Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_preview_the_experience.htm&type=5).
2. After the experience applies, inspect `window.profileData` in the website's developer console. Confirm that `FirstName` matches the selected profile.
3. To verify the configured merge field fallback, test a profile with a missing source value.
4. Cancel the preview, and confirm that `revert()` removes `window.profileData`.

During a WPM preview, `revert()` removes the object when the preview ends. If your site retains profile data across navigation or login changes, clear that data as part of the site's session handling.

## Troubleshooting the Preview

If the preview doesn't produce the expected page object, use these checks to find the cause.

| Issue                         | Resolution                                                                                                      |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------- |
| The object is missing         | Check whether the experience and decision are active and eligible, and check the console for JavaScript errors. |
| The value is wrong or missing | Check the test profile, real-time profile data graph, merge field source, fallback, and variable mapping.       |

## See Also

- [_Salesforce Help_: Configure a Personalization Content Schema](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_configure.htm&type=5)
- [_Salesforce Help_: Configure a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_personalization_point_configure.htm&type=5)
- [_Salesforce Help_: Add a Decision to a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_add.htm&type=5)
- [_Salesforce Help_: How Variable Mapping Works in Handlebars with JavaScript Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_variable_mapping.htm&type=5)
- [JavaScript Lifecycle Hooks for Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/javascript-lifecycle-hooks-web-experience-templates.html)
- [_Salesforce Help_: Preview the Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_preview_the_experience.htm&type=5)
