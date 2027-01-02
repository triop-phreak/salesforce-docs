---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1eb7ee59a2245c7aef3162a7ca835c7585f6c291c457557ebc39ce19e65d14cd
title: AgentforcePageContext
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/ios/agentforce-page-context-ios.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-page-context-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee7465eab7725c4438c988a259e77d36f83339c2cdcfc1987079c3cf2ddf0d7c
products:
  - Agentforce
---
# AgentforcePageContext

`struct AgentforcePageContext`

Represents the current page context within a Salesforce application.

## Overview

This structure encapsulates information about the user's current location and context within the application, enabling the Agentforce SDK to provide contextually relevant responses and suggestions.

## Declaration

```swift
struct AgentforcePageContext
```

## Properties

| Property      | Type    | Description                                                               |
| ------------- | ------- | ------------------------------------------------------------------------- |
| actionName    | String? | The current action being performed on the page                            |
| appName       | String? | The name of the current Salesforce application                            |
| objectApiName | String  | The API name of the current Salesforce object                             |
| pageName      | String? | The name of the current page, if applicable                               |
| pageType      | String? | The type of page currently being displayed                                |
| recordId      | String? | The unique identifier of the current record, if viewing a specific record |

## Methods

| Method | Signature                                 | Description                                                              |
| ------ | ----------------------------------------- | ------------------------------------------------------------------------ |
| init   | `init(appName:objectApiName:attributes:)` | Creates a new page context with the specified app and object information |

## Example Usage

```swift
// Object home page context
let objectContext = AgentforcePageContext(
    appName: "Sales Cloud",
    objectApiName: "Account"
)

// Record page context
let recordContext = AgentforcePageContext(
    appName: "Sales Cloud",
    objectApiName: "Account",
    attributes: [
        "recordId": "0018c00003K5dXbAAJ",
        "actionName": "view"
    ]
)
```
