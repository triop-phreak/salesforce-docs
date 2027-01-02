---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3a921e51e471f3045aeca2392647f4367340908245c8062b74c1a14532782eb
title: PUT /interaction/v1/eventDefinitions/{id}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/updateEventDefinition.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_interaction/updateEventDefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb0a242826f77bdfbc20e5d69321b8c132701ea8623b40c67f81242f1aeba4a3
products:
  - Marketing Cloud Engagement
---
# PUT /interaction/v1/eventDefinitions/{id}

Updates an event definition by ID or key. Once an event definition is created, only a few properties can be updated. To call this resource, assign your API Integration the Automation | Interactions | Read scope.

## URL Parameters

| Name  | Type   | Description                                                                                                   |
| ----- | ------ | ------------------------------------------------------------------------------------------------------------- |
| `id`  | string | Required. The ID of the event definition expressed in the form of a GUID (UUID). Required if not using a key. |
| `key` | string | Required. The key of the event definition. Required if not using ID. Prefix the value with `key:`.            |

## JSON Parameters

| Status                         | Name   | Type | Description                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------ | ------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                         | string |      | A name for the event.                                                                                                                                                                                                                                                                                                                                                                 |
| `eventDefinitionKey`           | string |      | The unique ID of an event definition. Don't include special characters.                                                                                                                                                                                                                                                                                                               |
| `sourceApplicationExtensionId` | string |      | A link to the application extension that defines the configuration screens for this type. Journey Builder uses this ID to filter shared entry sources. For example, for the Event Definition to be visible in the Existing Entry sources panel in the UI, this field needs to be populated. To obtain this value, perform a GET eventDefinition on similar events in Journey Builder. |
| `dataExtensionId`              | string |      | The ID for the data extension associated with the event. Events fired from the API write to this data extension.                                                                                                                                                                                                                                                                      |
