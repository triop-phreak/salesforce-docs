---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1fcda2628d01b089c4c524b7b33e0fdfdcb85bf3cb4c3dea35e6c30b82d3d9e
title: Postmonger Events Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/using-postmonger.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/using-postmonger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cbb06447dfe4a7f5b014af379015276adb10387a85d92b47954923dd5494e24
products:
  - Marketing Cloud Engagement
---
# Postmonger Events Reference

Postmonger is required for use with any custom journey component. It loads from a custom .js file in your app and acts as a mediator between your configuration app in the iframe and Journey Builder.

- [Postmonger Events Reference](#postmonger-events-reference)
  - [Events Broadcast by the Custom **Activity**](#events-broadcast-by-the-custom-activity)
  - [Events Broadcast by Journey Builder](#events-broadcast-by-journey-builder)
  - [Related Items](#related-items)

## Events Broadcast by the Custom **Activity**

`ready`

```json
connection.trigger('ready');
```

- Called any time there is load time required between Journey Builder and the custom application (on iFrame load, and whenever a Next or Back button is clicked).
- Upon calling `ready` for the first time, Journey Builder responds by calling the event `initActivity` or `initEvent` and passing an activity definition JSON payload.

`requestTokens`

```json
connection.trigger('requestTokens');
```

- May be called at any time, typically on page load.
- In response, Journey Builder broadcasts `requestedTokens` with a tokens payload.

`requestEndpoints`

```json
connection.trigger('requestEndpoints');
```

- May be called at any time, typically on page load.
- In response, Journey Builder broadcasts `requestedEndpoints` with a REST endpoint payload.

`nextStep`

```json
connection.trigger('nextStep');
```

- Called in response to `clickedNext` if there are no validation failures.

`prevStep`

```json
connection.trigger('prevStep');
```

- Called in response to `clickedBack` if there are no validation failures.

`requestCulture`

```json
connection.trigger('requestCulture');
```

- May be called any time, typically on page load.
- In response, Journey Builder broadcasts `requestedCulture` with the language and culture code.

`updateSteps`

```json
connection.trigger('updateSteps', [ <step objects> ]);
```

- Called if the configuration flow needs to change, for instance, when a step in the configuration flow should be shown or hidden based on user input.

- Pass an array of steps, each with the format: `{ key: 'step1', label: 'Step 1', active: true }`

- `label`

  - If the value matches an entry in one of the `lang` objects in the custom application's config.json, the localized text will be shown.

- `active`

  - Valid values: true, false (boolean)
  - If set to false, the step is hidden from the wizard and skipped during step navigation.

`updateButton`

```json
connection.trigger('updateButton', { button: 'next', text: 'done', visible: true });
```

- Called any time `clickedNext` or `clickedBack` is called by Journey Builder. May also be called programmatically, for instance, to disable the Next button if the user does not have a valid entry for a given field.

- `button`

  - Valid values: 'next', 'back'

- `text`

  - Only applicable for the 'next' button.
  - Valid values: 'next', 'done' (Journey Builder provides i18n text)
  - Custom Events may not edit the text, as there are always steps following the custom event's configuration steps.

- `visible`

  - Only applicable for the 'back' button.
  - Valid values: true, false (boolean)

- `enabled`

  - Valid values: true, false (boolean)

`updateActivity` or `updateEvent`

```json
var payload = {};

...
// Set payload to the response received on 'initActivity'
// Make changes based on user input
...

connection.trigger('updateActivity', payload);
```

- Called when the activity modal should be closed, with the data saved to the activity on the canvas.

- Expects an activity definition payload to be passed.

  - `payload.metaData.isConfigured` must be set to `true` for the journey to recognize the activity as fully configured (required for activation).

- Calling `updateActivity` at any time will skip any remaining configuration steps.

`destroy`

```json
connection.trigger('destroy');
```

- Currently only works for `runningModal`.
- Causes the modal window to close.

`requestInteractionDefaults`

```json
connection.trigger('requestInteractionDefaults');
```

- May be called at any time. Typically called on page load. Only required in order to receive the defaults selected by Channel Address Priority.
- In response, Journey Builder fires `requestedInteractionDefaults` with the current journey default settings.

`requestInteraction`

```json
connection.trigger('requestInteraction');
```

- May be called at any time.
- If the response code is 200 (OK), Journey Builder fires `requestedInteraction`.

`requestTriggerEventDefinition`

```json
connection.trigger('requestTriggerEventDefinition');
```

- May be called at any time.
- If the response code is 200 (OK), Journey Builder fires `requestedTriggerEventDefinition`.

## Events Broadcast by Journey Builder

`init*`

```json
connection.on('initActivity', function(payload) { ... });
```

- Context-dependent aliases

  - Activity: `initActivity`
  - Event: `initEvent`
  - Running Hover: `initActivityRunningHover`
  - Running Modal: `initActivityRunningModal`

- Broadcast in response to the first `ready` event called by the custom application. This is typically done on `$(window).ready()`.

- Response (`payload`): `{ name: 'MyActivity', metaData: {}, arguments: {}, configurationArguments: {}, outcomes: [], errors: [] }`

  - The `errors` property contains either an array of validation error messages specific to the activity or the value `null`.

- When the activity is dragged from the activity list initially (meaning that it has no existing data), the default activity structure is pulled from the custom application's config.json. If the activity is a configured activity, the existing saved JSON structure of the activity is passed.

`requestedTokens`

```json
connection.on('requestedTokens', function(tokens) { ... });
```

- Broadcast in response to a `requestTokens` event called by the custom application. Journey Builder passes back an object containing both a legacy token and a Fuel2 token.
- Response (`tokens`): `{ token: <legacy token>, fuel2token: <fuel api token> }`

`requestedEndpoints`

```json
connection.on('requestedEndpoints', function(endpoints) { ... });
```

- Broadcast in response to a `requestEndpoints` event called by the custom application. Journey Builder passes back an object containing a REST host URL.
- Response (`endpoints`): `{ restHost: <url> }` i.e. "rest.s1.qa1.exacttarget.com"

`clickedNext`

```json
connection.on('clickedNext', function() { ... });
```

- Broadcast when the next button has been clicked on the configuration modal. The activity should respond by calling `nextStep` (or `ready`, if validation failed, and the custom activity wants to prevent navigation to the next step).

`clickedBack`

```json
connection.on('clickedBack', function() { ... });
```

- Broadcast when the back button has been clicked on the configuration modal. The activity should respond by calling `prevStep` (or `ready`, if validation failed, and the custom activity wants to prevent navigation to the previous step).

`gotoStep`

```json
connection.on('gotoStep', function(step) { ... });
```

- Broadcast when a new step has been loaded (either via button navigation, or the user clicking on a step via the wizard). Returns a `step` payload.
- Response: `{ key: 'step1', label: 'Step 1' }`

`requestedCulture`

```json
connection.on('requestedCulture', function(cultureCodeString) { ... });
```

- Broadcast in response to a `requestCulture` event called by the custom activity.
- Response (`cultureCodeString`): `en-US`, `de-DE`, `pt-BR`, etc.

`requestedInteractionDefaults`

```json
connection.on('requestedInteractionDefaults', function(settings) { ... });
```

- Fired in response to a `requestInteractionDefaults` event called by the Custom Activity. Journey Builder passes back an object containing the current journey default settings for activities.
- Default Response: `{ email: [ "{{Contact.Default.Email}}" ] }`
- Sample Response: `{ email: [ "{{Event.my-event-key.SubmittedEmailAddress}}", "{{Contact.Default.Email}}" ] }`

`requestedInteraction`

```json
connection.on('requestedInteraction', function(interaction) { ... });
```

- Fired in response to a `requestInteraction` event called by the Custom Activity. Journey Builder passes back an object containing the current journey. See the Journey Spec for an example of the response body format.
- Response: `{ activities: [...], defaults: {}, ...}`

`requestedTriggerEventDefinition`

```json
connection.on('requestedTriggerEventDefinition', function(eventDefinitionModel) { ... });
```

- Fired in response to a `requestTriggerEventDefinition` event called by the Custom Activity. Journey Builder passes back either an object containing the current Entry Source Event Definition Model, or null.
- Response: `{ id: '0000-0000-000-0001', name: 'my first event definition' ...}`

## Related Items

- [Get Postmonger on Github](https://github.com/kevinparkerson/postmonger)
- [Example REST Activity Using Postmonger](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/example-rest-activity.md)
- [Journey Specification](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-apis/getting-started-spec.md)
