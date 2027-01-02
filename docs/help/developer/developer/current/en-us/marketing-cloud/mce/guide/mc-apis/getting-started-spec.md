---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3aceafd8d4d40021a33e467c2772a1f4335260aec68df2e0deaa3e2bd88dcbc
title: Get Started with the Journey Specification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getting-started-spec.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/getting-started-spec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40d14dbe79eb70868f3fcd2aa95b6f5826d0d5b7239b6d49b105a79c87624af9
products:
  - Marketing Cloud Engagement
---
# Get Started with the Journey Specification

The Journey Specification is a structured JSON representation of a single journey in Journey Builder. The Journey Spec is used via REST API requests to the Marketing Cloud Engagement interaction service. The Journey spec provides developers with a structural syntax to programmatically compose journeys. It also allows Journey Builder engineers to rapidly create a robust ecosystem of Journey Builder functionality. Importantly, the Journey Spec guarantees that all changes to a journey are atomic, which prevents partial data corruption.

## Structure

The Journey Spec is represented using a JSON serialized string. Journey, event, activity, and goals are the four (4) primary object properites the specification makes available:

- Journey: (sometimes called interaction) The **core** object, without this object you are unable to create any other properties of a journey using the spec.
- Event: This is called a `trigger` in the Journey Spec and determines entry settings for the journey.
- Activity: Instead of separating Waits, Activities, Exits, and so on, the Journey Spec calls all of these activities. Outcomes are used to map one activity to the next activity in the flow of a journey, once the current activity has completed.
- Goal: This object is how Journey Builder can provide information about the success of a journey.

Using the primary objects of the Journey Spec, you can create extremely complex journeys using just a text editor and a REST client.

## Important considerations about the Journey Spec hierarchy

- The trigger contains the eventDefinitionKey of the entry event that will trigger this journey. There can only be a single entry event.
- There is no start activity. The first activity is the activity which has no preceding activity. It is generally the first one in the list of activities.
- There is no end activity. Endings or exits are denoted by an outcome with a `next` value of null. Contacts will be ejected from the journey when they reach that outcome.
- The goal is unique and isn’t an activity.
- Journey keys must be unique within a MID.
- Activity keys must be unique within a journey.
- Arguments may contain expressions to be processed by the engine using Data Binding. Use the Mustache template language to write these expressions. These expressions can access data that are available in the journey context (e.g. contact data) or data that are the output of a previous activity.
- Outcomes will be an array of outcome objects on the activity. The outcome object(s) will denote the next activity/activities.

## Journey Object

The journey object has the following properties:

- `id` - A unique identifier for this journey that is generated and assigned by the journey API during creation. Read-only.
- `version` - This number denotes the iteration of this particular journey. Read-only.
- `key` - Required. The customer key (also a unique identifier within the MID) for this journey. This is defined by the developer and can be used to address this journey in most API calls.
- `name` - Required. The display name used in the Journey Builder UI for this journey. This value is visible to every user of your Marketing Cloud Engagement account. You can also use this value as a filter with the `nameOrDescription` query parameter.
- `description` - A human readable description of this journey that informs others of purpose. You can also use this value as a filter with the `nameOrDescription` query parameter.
- `workflowApiVersion` - Required. Represents the current release of the Journey Spec.
- `goals` - An array of `goals` containing a single object. Journeys only support one goal.
- `triggers` - An array of `triggers` containing a single object. Journeys only support one trigger.
- `defaults` - An object that contains an ordered list of email expressions used to determine which email address to use as the default.
- `activities` - An array that includes all the activities of the journey.

## Example Journey Object

```js
// If you are just building the JSON to use in an API request, use the following syntax. This object contains the required properties to create any journey in Journey Builder.

{
    "key": "a-key-that-is-unique-for-MID",
    "name": "This is my first journey",
    "description": "This is a description of my journey.",
    "defaults": {
       "email": [
           "{{Event.event-key.EmailAddress}}",
           "{{Contact.Default.Email}}"
       ]
       },
    "workflowApiVersion": 1.0
}

// To reference the journey later, perhaps for an AJAX request, the following format for creating a journey Object might be more useful.

// In JavaScript, this is a variable named 'myInteraction' whose value is an **empty object**.
var myInteraction = {};

// This is an alternative syntax for adding attributes to an object along with their respective properties (just for your reference).
myInteraction.key                   = "a-key-that-is-unique-for-MID";
myInteraction.name                  = "This is our first journey";
myInteraction.description           = "This is a description of my journey.";
myInteraction.workflowApiVersion    = 1.0;
myInteraction.version               = 1;
myInteraction.triggers              = [];
myInteraction.defaults                = [];
myInteraction.activities            = [];
myInteraction.goal                  = [];
```

## Event Object

An event (called `trigger` in the Journey Spec) is an object on the journey Object that determines the entry settings for the journey. The recommended `type` for events fired via the API and for custom events is `Event`, which uses the contact model and an optional expression to determine when contacts should enter the journey.

The Event object has the following properties:

- `key` - The key used to identify the entry event.
- `name` - The display name for the entry event.
- `type` - The type of entry event. The only supported value is `event`.
- `eventDefinitionKey` - The key used to filter appropriate events into filter for evaluation on entry into the journey. Do not include a period in the event definition key.
- `arguments` - Represents the arguments this event expects to be passed. This property is intended to be used at runtime.
- `configurationArguments` - Represents the arguments this particular event expects to be passed. This property is intended to be used at publish and runtime.
  - `criteria` - An XML string that represents the contact filter critieria.

```js
// This is the format of an Event (trigger) object (outside of the journey Object).

{
    "key": "event-key",
    "name": "Starting point for the journey",
    "type": "Event",
    "eventDefinitionKey": "my-entry-event-key",
    "arguments": {},
    "configurationArguments": {},

}

// The Event object can be plugged in to the Journey Spec like this:

{
    "key": "a-key-that-is-unique-for-MID",
    "name": "This is our first journey",
    "description": "We are using this journey to learn how to use the Journey Spec in Journey Builder",
    "workflowApiVersion": 1.0,
    "triggers": [
        {
            "key": "event-key",
            "name": "Starting point for the journey",
            "type": "Event",
            "eventDefinitionKey": "my-entry-event-key",
            "arguments": {},
            "configurationArguments": {},
        }
    ]
}
```

## Activity Objects

Activity Objects represent nearly every object type in the Journey Spec, with the exceptions of goals and events.

- [Email](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/send-email.md)
- [MultiCriteriaDecision](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/decision-split.md)
- [RandomSplit](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/random-split.md)
- [EngagementSplit](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/engagement-split.md)
- [DataExtensionUpdate](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apidata-extension-update.md)
- [Rest](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/rest.md)
- [Wait](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/wait.md)

The Activity object has the following properties:

- `id` - The unique ID for the activity.
- `key` - The unique customer key for the activity.
- `name` - The display name for this activity.
- `type` - Defines the activity type. The expected input for each activity must be passed as an argument to operate correctly.
- `outcomes` - An array of `outcome` objects.
  - `key` - The unique customer key for the outcome.
  - `next` - A string that maps to a valid journey activity key.
- `arguments` - An object that represents the arguments that the activity expects to be passed at runtime. Each activity type requires a different set of parameters.
- `configurationArguments` - An object that represents the arguments that the activity expects to be passed at publish and runtime. Each activity type requires a different set of parameters.

```js
// This is the format of an activity object (outside of the array and journey object).
{
    "key": "activity-key",
    "name": "The display name for the activity",
    "type": "[one of the supported activity types]",
    "outcomes": [],
    "configurationArguments": {},
    "arguments": {},
    "metaData": {}
}

// Outcomes and configurationArguments are addressed in the Activity Outcome Objects section.

// The activity object can be plugged in to the Journey Spec like this:

{
    "key": "a-key-that-is-unique-for-MID",
    "name": "This is our first journey",
    "description": "We are using this journey to learn how to use the Journey Spec in Journey Builder",
    "workflowApiVersion": 1.0,
    "activities": [
        {
            "key": "activity-key",
            "name": "The display name for the activity",
               "type": "[one of the supported activity types]",
            "outcomes": [],
            "configurationArguments": {},
            "arguments": {},
            "metaData": {}
        }
    ]
}
```

## Activity Outcome

The outcome objects provide some context for decision activities in determining which outcome they should select from the array. For example, on a `RandomSplit` the arguments are used to determine the likelihood that each contact has of traversing each outcome. Here is an example of an activity outcome:

```js
// Please note that the arguments attribute is [optional] on some activities and required by others.
{
    "next": "the-key-of-the-next-activity-to-start-when-this-activity-is-done",
    "arguments": {
        "someKey": "someValue"
    }
}
```

## Goal Object

The goal object is used to measure effectiveness of an associated journey. Goals are only evaluated via their criteria / Filter XML.

The goal object has the following properties:

- `name` - The display name for this goal.
- `key` - The customer key for this goal.
- `type` - The type of goal this is (only option currently is ContactEvent).
- `description` - The description for this goal, will be displayed in the Journey Builder user interface.
- `metaData` - A set of properties that aren’t specific to the definition or execution of this Event but are related to it.
  - `conversionUnit` - This value is used for deterministic evaluations of the goal, can be either "percentage" or "wholenumber".
  - `conversionValue` - Based on the conversionUnit this is the metric Journey Builder uses to determine if the goal has been satisfied.

```js
// This is the format of a Goal object (outside of the journey object).
    {
     "key": "goal-key",
     "name": "Our success metric",
     "description": "This goal determines the success of the journey",
     "type": "ContactEvent",
     "arguments": {},
     "configurationArguments": {
         "criteria": "<Filter XML goes here>"
         },
     "metaData": {}
    }

// The Goal object can be plugged in to the Journey Spec like this:

{
    "key": "a-key-that-is-unique-for-MID",
    "name": "This is our first journey",
    "description": "We are using this journey to learn how to use the Journey Spec in Journey Builder",
    "workflowApiVersion": 1.0,
    "goals": [
        {
            "key": "goal-key",
            "name": "Our success metric",
            "description": "This goal determines the success of the journey",
            "type": "ContactEvent",
            "arguments": {},
            "configurationArguments": {},
            "metaData": {}
        }
    ]
}
```

Using the above JSON, we could make a PUT request to Journey Builder and update our original journey with this new goal.

## Related Items

- [How Data Binding Works](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/how-data-binding-works.md)
- [Mustache Template Language](http://mustache.github.io/)
- [Journey Specification Example](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/reference.md)
- [Goal Format](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/goals.md)
