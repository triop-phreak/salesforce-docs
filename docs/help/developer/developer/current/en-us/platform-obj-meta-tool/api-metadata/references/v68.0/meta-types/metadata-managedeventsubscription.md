---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5de426442b1db54bd0cf335aa5799ce1718a3ccbfe728c08e0f74394bdb0618
title: ManagedEventSubscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-managedeventsubscription.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-managedeventsubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 868e0183e04f8108a6eeda7689efee0fc282bc104674069b0ed387ac61fb70f7
products:
  - Salesforce Platform
---
# ManagedEventSubscription

Represents a managed event subscription in Pub/Sub API. Use a managed event subscription to track the events that a subscriber client consumed and resume a subscription where it left off. This type extends the metadata type and inherits its `fullName` field.

**note:** This feature is a Beta Service. Customer may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at Agreements and Terms.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ManagedEventSubscription components have the suffix `.managedEventSubscription` and are stored in the `managedEventSubscriptions` folder.

## Version

Beta.

ManagedEventSubscription components are available in API version 60.0 and later.

## Special Access Rules

You must have the Customize Application permission to deploy and retrieve this type.

## Fields

### defaultReplay

- **Type:** EventSubscriptionReplayPreset (enumeration of type string)
- **Required:** No
- **Description:** The position in the stream where the subscription starts when the client initiates the subscription for the first time or if the client doesn’t commit a Replay ID.
- **Possible values:**
  - **LATEST** — (Default) The subscription starts from the latest events received. This option skips sending events that were published when the client was disconnected.
  - **EARLIEST** — The subscription starts from the earliest events stored in the event bus. This option sends new events and any other events less than 72 hours old. You can reprocess all stored events and catch up on missed events. Use this option sparingly. Subscribing with the `EARLIEST` option when a large number of event messages are stored can slow performance and exhaust the event delivery allocation.

### errorRecoveryReplay

- **Type:** EventSubscriptionReplayPreset (enumeration of type string)
- **Required:** No
- **Description:** The position in the stream where the subscription restarts if the committed Replay ID is invalid. The Replay ID can be invalid if it’s older than the event retention window.
- **Possible values:**
  - **LATEST** — (Default) The subscription restarts from the latest events received. This option skips sending events that were published when the client was disconnected.
  - **EARLIEST** — The subscription restarts from the earliest events stored in the event bus. This option sends new events and any other events less than 72 hours old. You can reprocess all stored events and catch up on missed events. Use this option sparingly. Subscribing with the `EARLIEST` option when a large number of event messages are stored can slow performance and exhaust the event delivery allocation.

### label

- **Type:** string
- **Required:** No
- **Description:** The label for the managed subscription.

### state

- **Type:** EventSubscriptionAdminState (enumeration of type string)
- **Required:** No
- **Description:** The execution state that the `ManagedSubscribe` RPC call consumes. If `state` is set to `RUN`, the subscription starts when the `ManagedSubscribe` RPC call is made. Otherwise, the subscription doesn't start. If an administrator later changes `state` from `RUN` to `STOP`, the system notifies the Pub/Sub API client of the new `state` value and the subscription disconnects. Also, the stored Replay ID value that was committed previously is deleted. The next time the `ManagedSubscribe` RPC call is made after `state` is changed from `STOP` to `RUN`, the subscription starts from the `defaultReplay` value. You must wait at least 5 minutes after changing the `state` to `STOP` before changing it back to `RUN`.

The possible values for `state` are:
- **Possible values:**
  - **RUN** — (Default) The subscription is running and delivering new events to the Pub/Sub API client.
  - **STOP** — The subscription is stopped. No events are delivered to the Pub/Sub API client during this state and the previously committed Replay ID is deleted.
  - **PAUSE** — Reserved for internal use.

### topicName

- **Type:** string
- **Required:** No
- **Description:** The topic name of the platform event or change event or the channel name of a custom platform event channel or custom or standard change data capture channel. The topic name can be one of the following values.

- For a platform event—`/event/EventName__e`
- For a custom platform event channel—`/event/CustomPEChannel__chn`
- For the standard change event channel—`/data/ChangeEvents`
- For a change event (replace `Object` with the object name)—`/data/ObjectChangeEvent`. For example, for Account, it’s `/data/AccountChangeEvent`.
- For a custom change event channel—`/data/CustomChangeChannel__chn`

### version

- **Type:** string
- **Required:** No
- **Description:** Reserved for internal use.

## Declarative Metadata Sample Definition

The following is an example of a ManagedEventSubscription component with the file name `My_Managed_Subscription.managedSubscription`.

```
<?xml version="1.0" encoding="UTF-8"?>
<ManagedEventSubscription xmlns="http://soap.sforce.com/2006/04/metadata">
    <defaultReplay>LATEST</defaultReplay>
    <errorRecoveryReplay>LATEST</errorRecoveryReplay>
    <label>My Managed Subscription</label>
    <state>RUN</state>
    <topicName>/event/Order_Event__e</topicName>
</ManagedEventSubscription>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>My_Managed_Subscription</members>
        <name>ManagedEventSubscription</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

