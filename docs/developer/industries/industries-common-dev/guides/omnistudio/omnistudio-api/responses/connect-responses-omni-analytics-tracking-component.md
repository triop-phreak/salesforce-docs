---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c19b3005eab497be809ddffab48bec110969732e676843e0e14344db42ed713
title: Omni Analytics Tracking Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-omni-analytics-tracking-component.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omni-analytics-tracking-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7545f3664661bb99ff56681275b627e77474a3a7f946d4fde9d60c0c23c037c
products:
  - Industry Solutions
---

# Omni Analytics Tracking Component

A tracking component definition for an OmniScript, FlexCard, or other OmniStudio component.

## JSON Example



```nolang
{
  "componentIdentifier": "0jNxx0000000001AAA",
  "componentType": "OmniScript",
  "componentVersion": "1",
  "identifier": "0jOxx0000000001AAA",
  "name": "IntakeScriptTracking",
  "omniTrackingCompGroupId": "0jPxx0000000001AAA",
  "omniTrackingComponentDefKey": "8c1f2a40-6b3e-4d91-9a27-1f0c6e5b4a33"
}
```

## Properties

| Property Name                | Type   | Description                                                                                                      | Filter Group and Version | Available Version |
| ---------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `componentIdentifier`        | String | 18-character Salesforce record ID of the component that is tracked, such as an OmniScript or Flexcard.      | Small, 60.0              | 60.0              |
| `componentType`              | String | Type of component that is tracked, such as OmniScript or FlexCard.                                          | Small, 60.0              | 60.0              |
| `componentVersion`           | String | Version of the component that is tracked.                                                                    | Small, 60.0              | 60.0              |
| `identifier`                 | String | 18-character Salesforce record ID of the tracking component definition.                                     | Small, 60.0              | 60.0              |
| `name`                       | String | Unique name of the tracking component definition.                                                            | Small, 60.0              | 60.0              |
| `omniTrackingCompGroupId`    | String | Identifier of the parent tracking group definition associated with this tracking component definition.      | Small, 60.0              | 60.0              |
| `omniTrackingComponentDefKey`| String | UUID that Salesforce generates to identify this record across orgs.                                         | Small, 60.0              | 60.0              |
