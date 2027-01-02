---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c119e46c7b34ee4659a6ac1da7484576d7f5a015ff31c8a3dcff365f28bd81e
title: Customer Service Center UI Customization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/customer-service-center/b2c-csc-ui-customization.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-csc-ui-customization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ac1aceb8ec9c1925ab03f57632a43ffc77b0cc8038cc34e42695211ed694f4b
products:
  - B2C Commerce
---
# Customer Service Center UI Customization

There are customizable areas in the Customer Service Center UI that can be modified directly in Business Manager.

**note:** Customizable areas aren't localized into languages supported by Business Manager. Customizable areas can be modified and localized as needed.

The customizable areas are composed of forms or views. All labels are obtained from Salesforce B2C Commerce metadata and can be overwritten.

Each customizable area has a default configuration. Modify the configuration as needed. To reset a configuration to the default, delete the modified configuration. However, before resetting the configuration to the default, if you want to save the modified configuration, copy, paste, and save it outside of Business Manager.

Replicate Customer Service Center UI customizations to a target system by checking CSC Settings as one of the Replication Tasks.

An advanced customization lets you reference data from predefined sources.

All attributes follow the naming conventions of OCAPI:

- System attributes are referenced as described in the corresponding Shop API documents. for example: postal_code
- Custom attributes are always marked with the prefix c\_ and have their own namespace, for example: c_HouseNumber

Each configuration contains at least two top-level elements and the version:

- version: specifies the version of the current configuration. When a new version is available, the version is automatically updated.
- areas: is the top-level and outermost configuration that defines the spaces or sections on the presentation layer. The area contains the layout and widgets. The area contains the specific tab layout and is referenced in the tab.
- [layout:](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-csc-layouts.md) specifies the appearance of a customizable area. For example, a form layout defines the fields in the form. The layout contains the widgets.
- [widgets:](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-csc-widgets.md) specifies functional UI elements that are used in the layout. Widgets register widgets and their respective configuration.

For example:

```json
{
  "_v": "4",
  "areas": {},
  "layout": [],
  "widgets": {}
}
```
