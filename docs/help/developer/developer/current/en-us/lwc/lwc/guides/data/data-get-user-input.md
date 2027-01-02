---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ea305cd2e0ee757a3d62eedce177c2421b03d4da8c419b98b34f9e3cfeed07e
title: Compare Base Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-get-user-input.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-get-user-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 159c39fbe1711109d0c98d2a69b703c61d02ae468e1c0d5670b648a714396374
products:
  - Salesforce Platform
---
# Compare Base Components

Compare `lightning-record*form` components to find the one that meets your use case.

These components provide a form layout. Field labels use values that are based on the default values in your org. The components handle record create, read, and update changes without requiring Apex code. They use [Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-ui-api.md) to cache and share record updates across components.

- [`lightning-record-edit-form`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form)—Displays an editable form.
- [`lightning-record-view-form`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form)—Displays a read-only form.
- [`lightning-record-form`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form)—Supports edit, view, and read-only modes.

**note:** The components support the objects that User Interface API supports. See [Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm).

| Feature                         | `lightning-record-form`                 | `lightning-record-view-form`            | `lightning-record-edit-form`            |
| ------------------------------- | --------------------------------------- | --------------------------------------- | --------------------------------------- |
| Create Records                  | ![Yes](https://developer.salesforce.com/media/checkmark.png) |                                         | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Edit Records                    | ![Yes](https://developer.salesforce.com/media/checkmark.png) |                                         | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| View Records                    | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |                                         |
| Read-Only Mode                  | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |                                         |
| Layout Types                    | ![Yes](https://developer.salesforce.com/media/checkmark.png) |                                         |                                         |
| Multi Column Layout             | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Custom Layout for Fields        |                                         | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Custom Rendering of Record Data |                                         | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

For most use cases, `lightning-record-form` provides a great starting point. It combines and simplifies the functionality of `lightning-record-view-form` and `lightning-record-edit-form`. All three components support a multi column layout. For example, you can use `<div class="slds-grid">` to create a column.

Specify either a layout type or the fields and the mode, and the component takes care of layout, validation, CRUD changes, and error handling. The `lightning-record-form` component also switches from edit mode to view mode after changes are submitted successfully.

**note:** To improve performance, specify fields instead of a layout whenever possible. Specify a layout only when you want the administrator, not the component, to control the fields that are provisioned. The component must handle receiving every field that is assigned to the layout for the context user.

For more advanced use cases that require custom field layouts and custom rendering of record data, use `lightning-record-view-form` and `lightning-record-edit-form`.

If you need more customization than the base components allow, such as a custom user interface, see [Build Custom UI to Create and Edit Records](https://developer.salesforce.com/docs/platform/lwc/data/data-salesforce-write.md) and [Get Record Data](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-example.md).

**See Also**

- [Lightning Web Components Video Gallery: Using Metadata-Aware Base Components](https://developer.salesforce.com/tv/lwc-video-gallery)
