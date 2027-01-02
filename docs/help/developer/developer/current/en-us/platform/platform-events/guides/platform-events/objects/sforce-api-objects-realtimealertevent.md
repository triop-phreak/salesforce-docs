---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e9d74f1add06f83f02e080ee132c892417fd51e4729626b949e239498c05e5f
title: RealtimeAlertEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-realtimealertevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-realtimealertevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2fe2acacffc4d4aceae5a10d329f882e3d81a024bd76a8426e49d22e5e8ff61
products:
  - Salesforce Platform
---

# RealtimeAlertEvent

Notifies subscribers of Amazon CloudWatch alarm events from your Service Cloud Voice Amazon Connect instance. This object is available in API version 54.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Flows|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Processes|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Streaming API (CometD)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/RealtimeAlertEvent`

## Special Access Rules

Accessing this object requires Service Cloud Voice with Amazon Connect enabled.

## Event Delivery Allocation Enforced

Yes

## Fields

### `Description`

**Type:** string

**Properties:** None

**Description:** Required. Description of the alert fired.

### `EventDateTime`

**Type:** datetime

**Properties:** None

**Description:** Date and time when the alert occurred. For example: `2020-12-18 21:59:48`.

### `Name`

**Type:** string

**Properties:** None

**Description:** Required. Name of the alert fired.

### `Payload`

**Type:** string

**Properties:** None

**Description:** More information and data associated with the alert.

### `Severity`

**Type:** string

**Properties:** None

**Description:** Required. Severity of the triggered alarm. Possible values: Values are Critical, Warning, or Information. When using Amazon CloudWatch with Service Cloud Voice, the following alarm states map to severity values: Values are ALARM maps to Critical, INSUFFICIENT_DATA maps to Warning, or OK maps to Information.

### `Source`

**Type:** string

**Properties:** None

**Description:** Required. The source of the alert. For example, this value can be the service name: `AWS Cloudwatch`.

## Usage

The following example shows how to process RealtimeAlert events. This Apex trigger example fires when a platform event message is published and creates a Chatter post on the admin profile with event details.

```apex
trigger RealtimeAlertEventTrigger on RealtimeAlertEvent (after insert) {
   Id profileId = [select Id from User where User.Profile.Name = 'System Administrator' limit 1].Id;
    for(RealtimeAlertEvent e : trigger.new) {        
       Feeditem Post = New Feeditem();
       Post.ParentId= profileId;
       Post.Body = 'Alert occurred in the service: ' + e.Source + '\n' +
            'Name: ' + e.Description + '\n' +
            'Severity: ' + e.EventDateTime + '\n' +
            'Payload: ' + e.Payload + '\n' +
            'EventDate: ' + e.EventDateTime + '\n' +
            'Description: ' + e.Name + '\n';
       insert Post;
    }
}
```

## Example

The code example displays as a Chatter post that contains the following:

```nolang
Alert occurred in the service: aws cloudwatch alarm
Name: alert description
Severity: 2021-11-05 11:11:11
Payload: payload
EventDate: 2021-11-05 11:11:11
Description: alert name
```

