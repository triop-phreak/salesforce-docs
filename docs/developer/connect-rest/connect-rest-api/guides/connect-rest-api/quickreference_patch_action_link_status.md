---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e331312ececefbf5e0a3c4929b4dc9c69f1ff26e13706f8e301b15a45d54cb6
title: "Example: Update the Status of an Action Link or Invoke an Action Link"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/quickreference_patch_action_link_status.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickreference_patch_action_link_status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a59bc67cc837e9aff888f7363b72d4b56012f7bc95b53f2ec0b56267f846cb7
products:
  - Salesforce Platform
---

# Example: Update the Status of an Action Link or Invoke an Action Link

This example updates the status of an action link or invokes an action link.

## Usage

Use this resource to update the `status` property of an action link. To invoke an `Api` or an `ApiAsync` action link, set the status to `PendingStatus`. The `status` of the action link in combination with the `labelKey` property of the Action Link Definition Input determines the text that displays in the UI.

Different types of action links have different `status` workflows.

### Api

To invoke an `Api` action link from an app, make a PATCH request to mark the link `PendingStatus`. Salesforce handles the call out to the `actionUrl` that was provided in the Action Link Definition Input. For an `Api` action link, Salesforce sets the `status` to `SuccessfulStatus` or `FailedStatus` based on the HTTP status code returned by your server.

### ApiAsync

To invoke this action from an app, make a PATCH request to mark the link `PendingStatus`. Salesforce handles the call out to the `actionUrl` that was provided in the Action Link Definition Input. For an `ApiAsync` action link, the callout starts an asynchronous operation on your server. Salesforce sets `status` to `PendingStatus` unless the call returned an error status code, in which case it sets `status` to `FailedStatus`. When your server has finished the asynchronous processing it should call back and PATCH the action link to `SuccessfulStatus` or `FailedStatus`.

### Download and Ui

Direct the user to download or visit the UI from the link in the `actionUrl` of the Platform Action response body. Your application must decide when to make a PATCH request to set `status` to `SuccessfulStatus` or `FailedStatus`.

**note:** You can’t PATCH the `status` of an action link:

- Back to `NewStatus` from a different `status`.
- From a terminal `status` (`FailedStatus` or `SuccessfulStatus`) to `NewStatus` or `PendingStatus`.
- When the action link belongs to an action link group whose `executionsAllowed` property is `Unlimited`.
- For an `Api` or `ApiAsync` action link whose `executionsAllowed` property is `Once`, when a user PATCHes the `status` to `PendingStatus` for the first time, the callout is made to the action link. If the same user PATCHes it to `PendingStatus` again, Salesforce returns the current action link information. However, if another user PATCHes the status to `PendingStatus`, Salesforce throws an error. In both cases, the callout to the action link is not resent.

## Resource

[`/connect/action-links/{actionLinkId}`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Action-Links-Resources)

Get information about or update the `status` of an action link. The `status` of the action link in combination with the `labelKey` property of the Action Link Definition Input determines the text that displays in the UI. To trigger the API request for `Api` and `ApiAsync` action links, set the `status` to `PendingStatus`.

## HTTP method

PATCH

## Request body

Action Link Input

## Request body example

```
{ "status":"SuccessfulStatus" }
```

## Request parameter

`status`

## Request parameter example

```
/services/data/v69.0/connect/action-links/{actionLinkId}?status=SuccessfulStatus
```

## Returns

Platform Action
