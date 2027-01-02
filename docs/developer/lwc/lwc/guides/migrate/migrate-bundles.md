---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc4c0465ec49bcb2357055d7adb44b50b21963880554d7abcb2ce70a1fe4499a
title: Migrate Component Bundle Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-bundles.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-bundles.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 141406ac0c7145e8c362baed15f7cc11cfcd30c673140f1426ba6ff4f129115f
products:
  - Salesforce Platform
---
# Migrate Component Bundle Files

The component bundle file structure is different for the Aura programming model versus the Lightning Web Components programming model.

Here's how the files map between the two programming models.

| Resource      | Aura File             | Lightning Web Components File | See Also                                                                                                                                                                                                 |
| ------------- | --------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Markup        | `sample.cmp`          | `sample.html`                 | [Component HTML File](https://developer.salesforce.com/docs/platform/lwc/create/create-components-html-file.md)                                                                                                                                          |
| Controller    | `sampleController.js` | `sample.js`                   | [Component JavaScript File](https://developer.salesforce.com/docs/platform/lwc/create/create-components-javascript.md)                                                                                                                                   |
| Helper        | `sampleHelper.js`     | `sample.js`                   | [Lightning Components Developer Guide: Helpers](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/js_helper.htm)                                                                |
| Renderer      | `sampleRenderer.js`   | `sample.js`                   | [Lightning Components Developer Guide: Renderers](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/js_dom_modify_framework.htm)                                                |
| CSS           | `sample.css`          | `sample.css`                  | [Component CSS File](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-file.md)                                                                                                                                        |
| Documentation | `sample.auradoc`      | Not currently available       | [Lightning Components Developer Guide: Component Documentation](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_documentation.htm)                                 |
| Design        | `sample.design`       | `sample.js-meta.xml`          | [Component Configuration File](https://developer.salesforce.com/docs/platform/lwc/create/create-components-meta-file.md)                                                                                                                                 |
| SVG           | `sample.svg`          | Not currently available       | [Lightning Components Developer Guide: Custom Icons](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder.htm#components_config_for_app_builder) |

**note:** The controller, helper, and renderer files in an Aura component map to one JavaScript file in a Lightning web component.
