---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49f7166eadd696d849bff48aca2ff7a244a87a4bdb2fcf37c7746cefed711c6c
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fscwmgen/recordalertswrapper/apex-fscwmgen-recordalertswrapper-call.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fscwmgen-recordalertswrapper-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8ed52ffd3fcce9924c74af0da137920b1b79b6cc5d78d8712295ddf39807507
products:
  - Financial Services
---

# `call(action, args)`

This method calls one of the available RecordAlertsWrapper actions and passes arguments to that action.

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The action to call. The value must be one of the following:

      -   _getAlertsByWhatId_ — Returns all active Record Alerts with the specified Id, where SnoozeUntilDate \< now \< ValidUntilDate.
      -   _getAlertsByWhatIdBatch_ — Returns all active record alerts with one of the specified Ids, where SnoozeUntilDate \< now \< ValidUntilDate.
      -   _snoozeAlert_ — Snoozes the Record Alert with the specified Id until the snoozeUntilDate value.
      -   _dismissAlert_ — Dismisses the record alert with the specified Id by setting the isActive field to false.

- _args_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      The arguments passed to the corresponding action:

      -   _getAlertsByWhatId_

          -   String Id — The Id of the what Id field to fetch Record alerts.

          -   boolean IsFSC — Set to true to group results by Financial Account and Record Alert Category.

          -   int Limit — Maximum number of alerts to return. Allowed values are 1-20.

          -   int childLimit — Maximum number of aggregated alerts to return. Allowed values are 1-10.

      -   _getAlertsByWhatIdBatch_

          -   List\<String\> Ids — The Ids of the what Id field to fetch Record alerts.

          -   boolean IsFSC — Set to true to group results by Financial Account and Record Alert Category.

          -   int Limit — Maximum number of alerts to return. Allowed values are 1-20.

          -   int childLimit — Maximum number of aggregated alerts to return. Allowed values are 1-10.

      -   _snoozeAlert_

          -   String Id — The id of the Record Alert to snooze.

          -   Date snoozeUntilDate — The date at which the Record Alert is no longer snoozed.

      -   _dismissAlert_

          -   String Id — The id of the record alert to dismiss.

## Return Value

The data returned by getAlertsByWhatId and getAlertsByWhatIdBatch looks like this:


```json
{
  "numAlerts": 2,
  "groupedAlerts": [
    {
      "Subject": "Sample Alert",
      "Description": "Sample Description",
      "WhatId": "0x0000002c4d4eM",
      "StartDate": "2022-11-30T15:05:47",
      "ValidUntilDate": "2023-11-30T15:05:47",
      "SnoozeUntilDate": "2022-12-05T15:05:47"
    }
  ],
  "alerts": [
    {
      "Subject": "Sample Alert",
      "Description": "Sample Description",
      "WhatId": "0x0000002c4d4eM",
      "StartDate": "2022-11-30T15:05:47",
      "ValidUntilDate": "2023-11-30T15:05:47",
      "SnoozeUntilDate": "2022-12-05T15:05:47"
    }
  ]
}

```

## Usage

To use this class in an Integration Procedure, specify the class in the Remote Class property, the action in the Remote Method property, and the arguments in the Additional Input property.

