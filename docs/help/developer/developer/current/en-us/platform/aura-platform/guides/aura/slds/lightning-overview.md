---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25330a010f0e9a7550a9471d32776ffa9706c91bdfb0878eba9e60a3b59c7e19
title: Working with Lightning Base Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/slds/lightning-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/lightning-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78908c3fe895bbbe064089a689156467db3552b44ec1151eb7f3be6fdf6d3d42
products:
  - Salesforce Platform
---

# Working with Lightning Base Components

Lightning base components are the building blocks that make up the modern user interfaces in Lightning Experience, Salesforce app, and Experience Builder sites.

Base components incorporate Lightning Design System markup and classes, providing improved performance and accessibility with a minimum footprint.

These base components handle the details of HTML and CSS for you. Each component provides simple attributes that enable variations in style. This means that you typically don’t need to use CSS at all. The simplicity of the base Lightning component attributes and their clean and consistent definitions make them easy to use, enabling you to focus on your business logic.

You can find base Lightning components in the `lightning` namespace to complement the existing `ui` namespace components. In instances where there are matching `ui` and `lightning` namespace components, we recommend that you use the `lightning` namespace component. The `lightning` namespace components are optimized for common use cases. Beyond being equipped with the Lightning Design System styling, they handle accessibility, real-time interaction, and enhanced error messages.

**note:** Components in the lightning namespace are available as Aura components and Lightning web components. We recommend using Lightning web components whenever possible. Lightning web components are custom HTML elements built using HTML and modern JavaScript. Lightning web components and Aura components can coexist and interoperate on a page. These components are part of the Lightning Component framework. See the [Lightning Web Components (LWC) Developer Guide](https://developer.salesforce.com/docs/component-library/documentation/lwc) for more information.

Base components are available for use with LWC. To migrate your base components, see [Migrate `ui` components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html).

While the base components are visual building blocks and provides minimum functionality out-of-the-box, they can be combined together to build “experience components” with richer capabilities and made accessible via the Lightning App Builder. Admins can drag-and-drop these experience components to build and configure user interfaces easily. For example, the Chatter Feed component in Lightning App Builder comprises a collection of tabs, a group of buttons, and a rich text editor.

The API version column denotes the minimum API version you must set to use the component in the Developer Console, the Salesforce Extensions for Visual Studio Code, or via API. Components that don’t specify a minimum API version are usable with any API version 37.0 and later.

**note:** Interactive examples for the following components are available in the [Lightning Component Library](https://developer.salesforce.com/docs/platform/aura-platform/components/component-library.md).

## Buttons

These components provide different button flavors.

| Type                   | Aura Component Name            | Description                                                        | SLDS 1                                                                              | API Version |
| ---------------------- | ------------------------------ | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------- | ----------- |
| Button                 | `lightning:button`             | Represents a button element.                                       | [Buttons](https://v1.lightningdesignsystem.com/components/buttons/)                 |             |
| Button Group           | `lightning:buttonGroup`        | Represents a group of buttons.                                     | [Button Groups](https://v1.lightningdesignsystem.com/components/button-groups/)     |             |
| Button Icon            | `lightning:buttonIcon`         | An icon-only HTML button.                                          | [Button Icons](https://v1.lightningdesignsystem.com/components/button-icons/)       |             |
| Button Icon (Stateful) | `lightning:buttonIconStateful` | An icon-only button that retains state.                            | [Button Icons](https://v1.lightningdesignsystem.com/components/button-icons/)       | 41.0        |
| Button Menu            | `lightning:buttonMenu`         | A dropdown menu with a list of actions or functions.               | [Menus](https://v1.lightningdesignsystem.com/components/menus)                      |             |
|                        | `lightning:menuItem`           | A list item in `lightning:buttonMenu`.                             |                                                                                     |             |
|                        | `lightning:menuDivider`        | A horizontal line separating menu items in `lightning:buttonMenu`. |                                                                                     |             |
|                        | `lightning:menuSubheader`      | A subheading for menu items in `lightning:buttonMenu`.             |                                                                                     |             |
| Button Stateful        | `lightning:buttonStateful`     | A button that toggles between states.                              | [Button Stateful](https://v1.lightningdesignsystem.com/components/buttons#Stateful) |             |
| Insert Image Button    | `lightning:insertImageButton`  | A button for inserting images in `lightning:inputRichText`.        | [Button Icons](https://v1.lightningdesignsystem.com/components/button-icons/)       | 43.0        |



## Data Entry

Use these components for data entry.

| Type                         | Lightning Component Name  | Description                                                                                                             | SLDS 1                                                                                                                                                                | API Version |
| ---------------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Address                      | `lightning:inputAddress`  | Represents an address compound field.                                                                                   | [Form Elements](https://v1.lightningdesignsystem.com/components/form-element/)                                                                                          | 42.0        |
| Checkbox Group               | `lightning:checkboxGroup` | Enables single or multiple selection on a group of options.                                                             | [Checkbox](https://v1.lightningdesignsystem.com/components/checkbox/)                                                                                                 | 41.0        |
| Combobox                     | `lightning:combobox`      | An input element that enables single selection from a list of options.                                                  | [Combobox](https://v1.lightningdesignsystem.com/components/combobox/)                                                                                                 |             |
| Dual Listbox                 | `lightning:dualListbox`   | Provides an input listbox accompanied with a listbox of selectable options. Options can be moved between the two lists. | [Dueling Picklist](https://v1.lightningdesignsystem.com/components/dueling-picklist/)                                                                                 | 41.0        |
| File Uploader and Preview    | `lightning:fileUpload`    | Enables file uploads to a record.                                                                                       | [File Selector](https://v1.lightningdesignsystem.com/components/file-selector/)                                                                                       | 41.0        |
|                              | `lightning:fileCard`      | Displays a representation of uploaded content.                                                                          | [Files](https://v1.lightningdesignsystem.com/components/files/)                                                                                                       |             |
| Input                        | `lightning:input`         | Represents interactive controls that accept user input depending on the type attribute.                                 | [Input](https://v1.lightningdesignsystem.com/components/input/)                                                                                                       |             |
| Input Field                  | `lightning:inputField`    | Represents an editable input for a field on a Salesforce object.                                                        | [Form Elements](https://v1.lightningdesignsystem.com/components/form-element/)                                                                                          | 42.0        |
| Input Name                   | `lightning:inputName`     | Represents a name compound field.                                                                                       | [Form Elements](https://v1.lightningdesignsystem.com/components/form-element/)                                                                                          | 42.0        |
| Input Location (Geolocation) | `lightning:inputLocation` | A geolocation compound field that accepts a latitude and longitude value.                                               | [Form Elements](https://v1.lightningdesignsystem.com/components/form-element/)                                                                                          | 41.0        |
| Radio Group                  | `lightning:radioGroup`    | Enables single selection on a group of options.                                                                         | [Radio Button](https://v1.lightningdesignsystem.com/components/radio-group/)<br><br>[Radio Button Group](https://v1.lightningdesignsystem.com/components/radio-button-group/) | 41.0        |
| Select                       | `lightning:select`        | Creates an HTML `select` element.                                                                                       | [Select](https://v1.lightningdesignsystem.com/components/select)                                                                                                      |             |
| Slider                       | `lightning:slider`        | An input range slider for specifying a value between two specified numbers.                                             | [Slider](https://v1.lightningdesignsystem.com/components/slider)                                                                                                      | 41.0        |
| Rich Text Area               | `lightning:inputRichText` | A WYSIWYG editor with a customizable toolbar for entering rich text.                                                    | [Rich Text Editor](https://v1.lightningdesignsystem.com/components/rich-text-editor)                                                                                  |             |
| Text Area                    | `lightning:textArea`      | A multiline text input.                                                                                                 | [Textarea](https://v1.lightningdesignsystem.com/components/textarea/#site-main-content)                                                                               |             |



## Displaying Data

Use these components to display data.

| Type               | Lightning Component Name      | Description                                                                                    | SLDS | API Version |
| ------------------ | ----------------------------- | ---------------------------------------------------------------------------------------------- | ---- | ----------- |
| Address            | `lightning:formattedAddress`  | Displays a formatted address that provides a link to the given location on Google Maps.        | N/A  | 42.0        |
| Click-to-dial      | `lightning:clickToDial`       |                                                                                                |      |             |
| Date/Time          | `lightning:formattedDateTime` | Displays formatted date and time.                                                              |      |             |
| Email              | `lightning:formattedEmail`    | Displays an email as a hyperlink with the `mailto:` URL scheme.                                |      | 41.0        |
| Geolocation        | `lightning:formattedLocation` | Displays a geolocation using the format `latitude, longitude`.                                 |      | 41.0        |
| Name               | `lightning:formattedName`     | Displays a formatted name that can include a salutation and suffix.                            |      | 42.0        |
| Number             | `lightning:formattedNumber`   | Displays formatted numbers.                                                                    |      |             |
| Output Field       | `lightning:outputField`       | Displays a label, help text, and value for a field on a Salesforce object.                     |      | 41.0        |
| Phone              | `lightning:formattedPhone`    | Displays a phone number as a hyperlink with the `tel:` URL scheme.                             |      | 41.0        |
| Rich Text          | `lightning:formattedRichText` | Displays rich text that’s formatted with allowed tags and attributes.                          |      | 41.0        |
| Text               | `lightning:formattedText`     | Displays text, replaces newlines with line breaks, and linkifies if requested.                 |      | 41.0        |
| Time               | `lightning:formattedTime`     | Displays a formatted time based on the user’s locale.                                          |      | 42.0        |
| URL                | `lightning:formattedUrl`      | Displays a URL as a hyperlink.                                                                 |      | 41.0        |
| Relative Date/Time | `lightning:relativeDateTime`  | Displays the relative time difference between the source date-time and the provided date-time. |      |             |



## Forms

Use these components to edit and view records.

| Type             | Lightning Component Name   | Description                                                                                                                 | SLDS 1                                                                       | API Version |
| ---------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------- |
| Record Edit Form | `lightning:recordEditForm` | A grouping of `lightning:inputField` components of record fields to be edited in a form.                                    | [Form Elements](https://v1.lightningdesignsystem.com/components/form-element/) | 42.0        |
| Record Form      | `lightning:recordForm`     | A container to simplify form creation for viewing and editing record fields.                                                | [Form Elements](https://v1.lightningdesignsystem.com/components/form-element/) | 43.0        |
| Record View Form | `lightning:recordViewForm` | A grouping of `lightning:outputField` components and other formatted display components to display record fields in a form. | [Form Elements](https://v1.lightningdesignsystem.com/components/form-element/) | 42.0        |



## Layout

The following components group related information together.

| Type      | Lightning Component Name     | Description                                                              | SLDS 1                                                                  | API Version |
| --------- | ---------------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------------------- | ----------- |
| Accordion | `lightning:accordion`        | A collection of vertically stacked sections with multiple content areas. | [Accordion](https://v1.lightningdesignsystem.com/components/accordion/) | 41.0        |
|           | `lightning:accordionSection` | A single section that is nested in a l`lightning:accordion` component.   |                                                                         |             |
| Card      | `lightning:card`             | Applies a container around a related grouping of information.            | [Cards](https://v1.lightningdesignsystem.com/components/cards/)         |             |
| Carousel  | `lightning:carousel`         | A collection of images that are displayed horizontally one at a time.    | [Carousel](https://v1.lightningdesignsystem.com/components/carousel/)   | 42.0        |
| Layout    | `lightning:layout`           | Responsive grid system for arranging containers on a page.               | [Grid](https://v1.lightningdesignsystem.com/utilities/grid)             |             |
|           | `lightning:layoutItem`       | A container within a `lightning:layout` component.                       |                                                                         |             |
| Tabs      | `lightning:tab`              | A single tab that is nested in a `lightning:tabset` component.           | [Tabs](https://v1.lightningdesignsystem.com/components/tabs/)           |             |
|           | `lightning:tabset`           | Represents a list of tabs.                                               |                                                                         |             |
| Tile      | `lightning:tile`             | A grouping of related information associated with a record.              | [Tiles](https://v1.lightningdesignsystem.com/components/tiles/)         |             |



## Navigation Components

The following components organize links and actions in a hierarchy or to visit other locations in an app.

| Type                | Lightning Component Name                | Description                                                                                             | SLDS 1                                                                                      | API Version |
| ------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ----------- |
| Breadcrumb          | `lightning:breadcrumb`                  | An item in the hierarchy path of the page the user is on.                                               | [Breadcrumbs](https://v1.lightningdesignsystem.com/components/breadcrumbs/)                 |             |
|                     | `lightning:breadcrumbs`                 | A hierarchy path of the page you're currently visiting within the website or app.                       |                                                                                             |             |
| Navigation          | `lightning:navigation`                  | Generates a URL for a page reference.                                                                   | N/A                                                                                         | 43.0        |
| Map                 | `lightning:map`                         | Displays a map of one or more locations                                                                 | [Map](https://v1.lightningdesignsystem.com/components/map/)                                 | 44.0        |
| Tree                | `lightning:tree`                        | Displays a structural hierarchy with nested items.                                                      | [Trees](https://v1.lightningdesignsystem.com/components/trees/)                             | 41.0        |
| Vertical Navigation | `lightning:verticalNavigation`          | A vertical list of links that take you to another page or parts of the page you’re in.                  | [Vertical Navigation](https://v1.lightningdesignsystem.com/components/vertical-navigation/) | 41.0        |
|                     | `lightning:verticalNavigationItem`      | A text-only link within `lightning:verticalNavigationSection` or `lightning:verticalNavigationOverflow` |                                                                                             |             |
|                     | `lightning:verticalNavigationItemBadge` | A link and badge within `lightning:verticalNavigationSection` or `lightning:verticalNavigationOverflow` |                                                                                             |             |
|                     | `lightning:verticalNavigationItemIcon`  | A link and icon within `lightning:verticalNavigationSection` or `lightning:verticalNavigationOverflow`  |                                                                                             |             |
|                     | `lightning:verticalNavigationOverflow`  | An overflow of items in `lightning:verticalNavigation`                                                  |                                                                                             |             |
|                     | `lightning:verticalNavigationSection`   | A section within `lightning:verticalNavigation`                                                         |                                                                                             |             |




## Visual Components

The following components provide informative cues, for example, like icons and loading spinners.

| Type                        | Lightning Component Name         | Description                                                                                   | SLDS 1                                                                                                                                                  | API Version |
| --------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Avatar                      | `lightning:avatar`               | A visual representation of an object.                                                         | [Avatars](https://v1.lightningdesignsystem.com/components/avatar/)                                                                                      |             |
| Badge                       | `lightning:badge`                | A label that holds a small amount of information.                                             | [Badges](https://v1.lightningdesignsystem.com/components/badges/)                                                                                       |             |
| Data Table                  | `lightning:datatable`            | A table that displays columns of data, formatted according to type.                           | [Data Tables](https://v1.lightningdesignsystem.com/components/data-tables/)                                                                             | 41.0        |
| Dynamic Icon                | `lightning:dynamicIcon`          | A variety of animated icons.                                                                  | [Dynamic Icons](https://v1.lightningdesignsystem.com/components/dynamic-icons/)                                                                         | 41.0        |
| Help Text (Tooltip)         | `lightning:helptext`             | An icon with a popover container a small amount of text.                                      | [Tooltips](https://v1.lightningdesignsystem.com/components/tooltips/)                                                                                   |             |
| Icon                        | `lightning:icon`                 | A visual element that provides context.                                                       | [Icons](https://v1.lightningdesignsystem.com/components/icons/)                                                                                         |             |
| List View                   | `lightning:listView`             | Displays a list view of the specified object                                                  | N/A                                                                                                                                                     | 42.0        |
| Messaging                   | `lightning:overlayLibrary`       | Displays messages via modals and popovers.                                                    | [Messaging](https://v1.lightningdesignsystem.com/guidelines/messaging/overview/)                                                                        | 41.0        |
|                             | `lightning:notificationsLibrary` | Displays messages via notices and toasts.                                                     | [Messaging](https://v1.lightningdesignsystem.com/guidelines/messaging/overview/)                                                                        | 41.0        |
| Path                        | `lightning:path`                 | Displays a path driven by a picklist field and Path Setup metadata.                           | [Path](https://v1.lightningdesignsystem.com/components/path/)                                                                                           | 41.0        |
| Picklist Path               | `lightning:picklistPath`         | Displays a path based on a specified picklist field.                                          |                                                                                                                                                         |             |
| Pill                        | `lightning:pill`                 | A pill represents an existing item in a database, as opposed to user-generated freeform text. | [Pills](https://v1.lightningdesignsystem.com/components/pills)                                                                                          |             |
| Pill Container              | `lightning:pillContainer`        | A list of pills grouped in a container.                                                       | [Pills](https://v1.lightningdesignsystem.com/components/pills)                                                                                          | 42.0        |
| Progress Bar                | `lightning:progressBar`          | A horizontal progress bar from left to right to indicate the progress of an operation.        | [Progress Bars](https://v1.lightningdesignsystem.com/components/progress-bar/)                                                                          | 41.0        |
| Progress Indicator and Path | `lightning:progressIndicator`    | Displays steps in a process to indicate what has been completed.                              | [Progress Indicators](https://v1.lightningdesignsystem.com/components/progress-indicator/)<br><br>[Path](https://v1.lightningdesignsystem.com/components/path/) | 41.0        |
| Tree Grid                   | `lightning:treeGrid`             | A hierarchical view of data presented in a table.                                             | [Trees](https://v1.lightningdesignsystem.com/components/trees/)                                                                                         | 42.0        |
| Spinner                     | `lightning:spinner`              | Displays an animated spinner.                                                                 | [Spinners](https://v1.lightningdesignsystem.com/components/spinners/)                                                                                   |             |



## Feature-Specific Components

The following components are usable only in the context of specific Salesforce features.

| Type                          | Lightning Component Name        | Description                                                                                       | SLDS | API Version |
| ----------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------- | ---- | ----------- |
| Lightning Page Region         | `lightning:flexipageRegionInfo` | Provides Lightning page region information to the component that contains it.                     | N/A  | 41.0        |
| Flow Interview                | `lightning:flow`                | Represents a flow interview in Lightning runtime.                                                 |      | 41.0        |
| Omni-Channel Toolkit          | `lightning:omniToolkitAPI`      | Provides API access to methods for the Omni-channel toolkit.                                      |      | 41.0        |
| Lightning Console Utility Bar | `lightning:utilityBarAPI`       | Provides API access to methods for the utility bar in Lightning Console.                          |      | 41.0        |
| Lightning Console Workspace   | `lightning:workspaceAPI`        | Provides API access to methods for the workspace in Lightning Console.                            |      | 41.0        |
| Embedded Chat                 | `lightningsnapin:prechatAPI`    | Enables customization of the user interface for the pre-chat page.                                |      | 42.0        |
| Embedded Chat                 | `lightningsnapin:settingsAPI`   | Provides API access to Embedded Service settings within your custom Embedded Service components.  |      | 43.0        |
| Embedded Chat                 | `lightningsnapin:minimizedAPI`  | Enables customization of the user interface for the minimized chat window for Embedded Chat.      |      | 43.0        |
| EmpJs Streaming API library   | `lightning:empApi`              | Provides access to methods for subscribing to a streaming channel and listening to event messages |      | 44.0        |


