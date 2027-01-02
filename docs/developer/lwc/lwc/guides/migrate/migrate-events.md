---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69bdec5ab1ead91b0073e5e0a2d408e8c4c7b129c50ad1482b2f666d7f3c9cc4
title: Migrate Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-events.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e26db94550d9542464b94b55621cd5e1031726fcd1ed429845f51d29370e217b
products:
  - Salesforce Platform
---
# Migrate Events

Migrate component events in Aura components to standard DOM events in Lightning web components.

Here’s an overview for working with events in Lightning web components.

- Create an event

  - : Instead of the proprietary `Event` object in Aura components, use the `Event` or `CustomEvent` standard DOM objects. There's no equivalent in Lightning web components for the `<aura:registerEvent>` tag in Aura component markup to register that a component can fire an event.

- Fire an event

  - : Instead of `event.fire()` in an Aura component, use `this.dispatchEvent(myEvent)`, which is a standard DOM method, in Lightning web components.

- Handle an event

  - : An Aura component uses the `<aura:handler>` tag in markup to define a handler. Alternatively a component can declare a handler action when it references another component in its markup. This Aura component uses `c:child` in its markup and declares a `handleChildEvent` handler for the `sampleComponentEvent` that `c:child` fires.

    ```html
    <c:child sampleComponentEvent="{!c.handleChildEvent}" />
    ```

    A Lightning web component can similarly declare a declarative handler. The event name in the declarative handler is prefixed by `on`.

    
    ```html
    <c-child onsampleComponentEvent={handleChildEvent}></c-child>
    ```

    The event handler function, `handleChildEvent`, is defined in the JavaScript file of the component.

    In a Lightning web component, you can also programmatically set up a handler using the standard `addEventListener()` method in the component's JavaScript file.

- Retrieve an event payload

  - : Use the `event.detail` property to retrieve the event payload unless otherwise stated.

## Migrate Application Events

Use the [Lightning message service (`lightning/messageService`)](https://developer.salesforce.com/docs/platform/lwc/use/message-channel/use-message-channel.md) to communicate with components within a single page or across multiple pages. You can also use the [pub-sub pattern](https://developer.salesforce.com/docs/platform/lwc/events/events-pubsub.md) to communicate between components within a single page.

## Migrate Standard Aura Events

This table maps standard Aura events, such as for navigating to a component or to display the record create panel, to usage in Lightning web components. Events that are not listed don’t currently have an equivalent in Lightning Web Components.

| Aura Component                           | Lightning Web Component                                                                                                                                                                                             | Description                                                                                                      |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `aura:locationChange`                    | The `hashchange` browser event fires when a window's hash changes. To handle this event, use the [`onhashchange`](https://developer.mozilla.org/en-US/docs/Web/API/WindowEventHandlers/onhashchange) event handler. | Fired when the hash part of the URL in the browser's location bar has been modified.                             |
| `aura:valueChange`                       | Use properties with custom getter and setter methods.                                                                                                                                                               | Fired when a property value has changed.                                                                         |
| `aura:valueDestroy`                      | Use the `disconnectedCallback()` lifecycle hook. See [Component Lifecycle](https://developer.salesforce.com/docs/platform/lwc/create/create-lifecycle-hooks.md).                                                                                                    | Fired when a component is destroyed.                                                                             |
| `aura:valueInit`                         | To replace the `init` event handler, use the `connectedCallback()` lifecycle hook. See [Migrate Initializers](https://developer.salesforce.com/docs/platform/lwc/migrate/migrate-initializers.md).                                                                  | Fired when a component has been initialized.                                                                     |
| `aura:valueRender`                       | Use the `renderedCallback()` or `render()` lifecycle hook. See [Component Lifecycle](https://developer.salesforce.com/docs/platform/lwc/create/create-lifecycle-hooks.md).                                                                                          | Fired when a component has been rendered.                                                                        |
| `force:createRecord`                     | Use the [navigation service](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).                                                                                                                                                               | Displays the record create panel.                                                                                |
| `force:editRecord`                       | Use the [navigation service](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).                                                                                                                                                               | Displays the record edit panel.                                                                                  |
| `force:navigateHome` (deprecated)        | Use the [navigation service](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).                                                                                                                                                               | Navigates to a record home page.                                                                                 |
| `force:navigateToComponent` (deprecated) | Use the [navigation service](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).                                                                                                                                                               | Navigates to a component.                                                                                        |
| `force:navigateToList`                   | Use the [navigation service](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).                                                                                                                                                               | Navigates to a list view.                                                                                        |
| `force:navigateToObjectHome`             | Use the [navigation service](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).                                                                                                                                                               | Navigates to an object home page.                                                                                |
| `force:navigateToRelatedList`            | Use the [navigation service.](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md)                                                                                                                                                               | Navigates to a related list.                                                                                     |
| `force:navigateToSObject`                | Use the [navigation service](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).                                                                                                                                                               | Navigates to a record.                                                                                           |
| `force:navigateToURL`                    | Use the [navigation service](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).                                                                                                                                                               | Navigates to a URL.                                                                                              |
| `force:refreshView`                      | Use the [RefreshView API](https://developer.salesforce.com/docs/platform/lwc/data/refreshview/data-refreshview.md).                                                                                                                                                 | Reloads the view without a page reload.                                                                          |
| `force:showToast`                        | Import the `lightning/platformShowToastEvent` module. See [Toast Notifications](https://developer.salesforce.com/docs/platform/lwc/use/use-toast.md)                                                                                                                | Displays a toast message to alert users of a success, error, or warning.                                         |
| `lightning:openFiles`                    | Use the navigation service. See [Open Files](https://developer.salesforce.com/docs/platform/lwc/use/use-open-files.md).                                                                                                                                             | Opens one or more file records.                                                                                  |
| `lightning:tabClosed`                    | Use the [`lightning__tabClosed`](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lwc_tabClosed.htm) Lightning message channel.                                    | Fires when a Console workspace or subtab has been successfully closed.                                           |
| `lightning:tabCreated`                   | Use the [`lightning__tabCreated`](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lwc_tabCreated.htm) Lightning message channel.                                  | Fires when a Console workspace or subtab has been successfully created.                                          |
| `lightning:tabFocused`                   | Use the [`lightning__tabFocused`](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lwc_tabFocused.htm) Lightning message channel.                                  | Fires when a Console workspace or subtab is focused.                                                             |
| `lightning:tabRefreshed`                 | Use the [`lightning__tabRefreshed`](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lwc_tabRefreshed.htm) Lightning message channel.                              | Fires when a Console workspace or subtab has been successfully refreshed.                                        |
| `lightning:tabReplaced`                  | Use the [`lightning__tabReplaced`](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lwc_tabReplaced.htm) Lightning message channel.                                | Fires when a Console primary tab or subtab has been successfully replaced.                                       |
| `lightning:tabUpdated`                   | Use the [`lightning__tabUpdated`](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lwc_tabUpdated.htm) Lightning message channel.                                  | Fires when a Console workspace or subtab has been updated, which includes label, icon, or other content changes. |
| `ltng:afterScriptsLoaded`                | Import the static resource and import methods from the `lightning/platformResourceLoader` module. See [Use Third-Party JavaScript Libraries](https://developer.salesforce.com/docs/platform/lwc/js/js-third-party-library.md).                                      | Fired when `ltng:require` has loaded all scripts listed in `ltng:require.scripts`                                |

**See Also**

- [Communicate with Events](https://developer.salesforce.com/docs/platform/lwc/events/events.md)
