---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d54d341345b752a89d87739c60f7efeecdc05e9f24037f28490a866fb2c2a76a
title: SalesforceInbox Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-salesforceinbox-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-salesforceinbox-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b292c53cad67e4a343f16c8f232fe3562344c388a3d11b65e76f0a115f67e4a7
products:
  - Salesforce Platform
---

# SalesforceInbox Class

Access information about Automated Activity Capture, which is available in Einstein and Salesforce Inbox.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## SalesforceInbox Methods

These methods are for `SalesforceInbox`. All methods are static.

-   **[shareActivity(activityId, sharingInfo)](#shareactivityactivityid-sharinginfo)**  


    Share emails or events with certain groups of users.


### `shareActivity(activityId, sharingInfo)`

Share emails or events with certain groups of users.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ActivitySharingResult shareActivity(String activityId, ConnectApi.ActivitySharingInput sharingInfo)`



#### Parameters

- _activityId_

    - : Type: String

      The ID of the activity.

- _sharingInfo_

    - : Type: [`ConnectApi.ActivitySharingInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-activity-sharing.md#connectapiactivitysharinginput)

      A `ConnectApi.ActivitySharingInput` object.

#### Return Value

Type: [`ConnectApi.ActivitySharingResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-activity-sharing-result.md#connectapiactivitysharingresult)

#### Usage

This method is a feature of both Sales Cloud Einstein and Inbox. It lets users connect their email and calendar to Salesforce. Then, their emails and events are automatically added to related Salesforce records. Users can specify who their individual emails and events are shared with.

