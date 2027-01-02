---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54f9812d677007addc2d29328eb0b095eb57d1d77f2df203255c14a43dba59ad
title: Lightning Data Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/data-service/data-service.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b22b23fc08cdd397933c396075aa5e7cf56d18dd8187b62e6e4c951185b07a32
products:
  - Salesforce Platform
---

# Lightning Data Service

Use Lightning Data Service to load, create, edit, or delete a record in your component without requiring Apex code. Lightning Data Service handles sharing rules and field-level security for you. In addition to simplifying access to Salesforce data, Lightning Data Service improves performance and user interface consistency.

At the simplest level, you can think of Lightning Data Service as the Lightning components version of the Visualforce standard controller. While this statement is an over-simplification, it serves to illustrate a point. Whenever possible, use Lightning Data Service to read and modify Salesforce data in your components.

Data access with Lightning Data Service is simpler than the equivalent using a server-side Apex controller. Read-only access can be entirely declarative in your component’s markup. For code that modifies data, your component’s JavaScript controller is roughly the same amount of code, and you eliminate the Apex entirely. All your data access code is consolidated into your component, which significantly reduces complexity.

Lightning Data Service provides other benefits aside from the code. It’s built on highly efficient local storage that’s shared across all components that use it. Records loaded in Lightning Data Service are cached and shared across components.

**note:** Working with Lightning Data Service in Lightning Web Components? See the [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.data_ui_api).

Components accessing the same record see significant performance improvements, because a record is loaded only once, no matter how many components are using it. Shared records also improve user interface consistency. When one component updates a record, the other components using it are notified, and in most cases, refresh automatically.

## Creating Components That Use Lightning Data Service

Lightning Data Service is available through `force:recordData` and several base components. To return raw record data, for example if you need to view or edit only a few fields, and don't need any UI elements or layout information, use `force:recordData`. When using `force:recordData`, load the data once and pass it to child components as attributes. This approach reduces the number of listeners and minimizes server calls, which improves performance and ensures that your components show consistent data. For more information, see [force:recordData documentation](https://developer.salesforce.com/docs/component-library/bundle/force:recordData/documentation).

To create a form for working with records, use `lightning:recordForm`, `lightning:recordEditForm`, or `lightning:recordViewForm`. One advantage of using the form-based components is that you can achieve many of your record display needs entirely in markup without JavaScript. Another powerful feature of the form-based components is automatic field mapping with field-level validation. The form-based components use a base component that’s appropriate for the field type to render the field automatically.

`force:recordData` doesn’t include any UI elements; it’s simply logic and a way to communicate to the server. Here are the components that use Lightning Data Service.

**`lightning:recordForm`** Display, create, or edit records

**`lightning:recordViewForm`** Display records with `lightning:outputField`

**`lightning:recordEditForm`** Create or edit records with `lightning:inputField`

**`force:recordData`** Create, edit, or delete record data using your own custom UI components

-   **[Loading a Record](https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service-load-record.md)**  


    Loading a record can be accomplished entirely in markup using `lightning:recordForm`. If you need a custom layout, use `lightning:recordViewForm`. If you need more customization than the form-based components allow for viewing record data, use `force:recordData`.

-   **[Editing a Record](https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service-save-record.md)**  


    The simplest way to create a form that enables you to edit a record is to use the `lightning:recordForm` component. If you want to customize the form layout or preload custom values, use `lightning:recordEditForm`. If you want to customize a form more than the form-based components allow, use `force:recordData`.

-   **[Creating a Record](https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service-create-record.md)**  


    The simplest way to create a form that enables users create a record is to use `lightning:recordForm`. If you want to customize the form layout or preload custom values, use `lightning:recordEditForm`. If you need more customization than the form-based components allow, use `force:recordData`.

-   **[Deleting a Record](https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service-delete-record.md)**  


    To delete a record using Lightning Data Service, call `deleteRecord` on the `force:recordData` component, and pass in a callback function to be invoked after the delete operation completes. The form-based components, such as `lightning:recordForm`, don’t currently support deleting a record.

-   **[Record Changes](https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service-handling-record-change.md)**  


    To perform more advanced tasks using `force:recordData` when the record changes, handle the `recordUpdated` event. You can handle record loaded, updated, and deleted changes, applying different actions to each change type.

-   **[Handling Errors](https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service-handling-errors.md)**  


    Lightning Data Service returns an error when a resource, such as a record or an object, is inaccessible on the server.

-   **[Changing the Display Density](https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service-display-density.md)**  


    In Lightning Experience, the display density setting determines how densely content is displayed and where field labels are located. Display density is controlled for the org in Setup, and users can also set display density to their liking from their profile menu.

-   **[Considerations](https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service-considerations.md)**  


    Lightning Data Service is powerful and simple to use. However, it’s not a complete replacement for writing your own data access code. Here are some considerations to keep in mind when using it.

-   **[Lightning Action Examples](https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service-example.md)**  


    Here are some examples that use the base components to create a Quick Contact action panel.

-   **[SaveRecordResult](https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service-saverecordresult.md)**  


    Represents the result of a Lightning Data Service operation that makes a persistent change to record data.

-   **[Displaying the Create and Edit Record Modals](https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service-modals.md)**  


    You can take advantage of built-in events to display modals that let you create or edit records via an Aura component.


