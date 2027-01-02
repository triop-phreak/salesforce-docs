---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4153e4e6b3f1070ca52ab309c5b68a578272a54033225d06dc38964a4f49534a
title: Parallel Subscription Configuration Examples in Tooling API and Metadata API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-ps-config.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-ps-config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43fa03062cec489943500c653a018bef9bd4d2a4184bddae6243dff8130b921e
products:
  - Salesforce Platform
---

# Parallel Subscription Configuration Examples in Tooling API and Metadata API

Configure parallel subscriptions for an Apex trigger by using PlatformEventSubscriberConfig in Tooling API or Metadata API.

Each PlatformEventSubscriberConfig corresponds to one Apex trigger subscriber. To configure parallel subscriptions, use these fields in PlatformEventSubscriberConfig: `NumPartitions` and `PartitionKey`.

-   The `NumPartitions` field is the number of parallel subscriptions, or partitions, that are created internally for an Apex trigger. It can be a number from 1 through 10.
-   The `PartitionKey` field value is hashed. Based on the generated hash value, the system determines which partition to send the event to. `PartitionKey` can be the standard `EventUuid` field or a required custom field of the platform event that the Apex trigger subscribes to. For the standard `EventUuid` field, the partition key format is the field name without the event name: `EventUuid`. For a custom field, the partition key includes the event name as a prefix in this format: `EventName__e.FieldName__c`.

## Example: Tooling API Request for the EventUuid Partition Key Field

This example shows the body of a REST request for PlatformEventSubscriberConfig in Tooling API. It specifies the `EventUuid` partition key and three partitions. `PlatformEventConsumerId` references the ID of the Apex trigger.

```nolang
{
    "DeveloperName":"MyOrderEventTriggerConfig",
    "MasterLabel":"MyOrderEventTriggerConfig",
    "PlatformEventConsumerId": "Apex_Trigger_Id",
    "PartitionKey": "EventUuid",
    "NumPartitions": "3"
}

```

## Example: Tooling API Request for a Custom Partition Key Field

This example shows the body of a REST request for PlatformEventSubscriberConfig in Tooling API. It specifies the name of a custom event field in `PartitionKey` and three partitions. `PlatformEventConsumerId` references the ID of the Apex trigger.

```nolang
{
    "DeveloperName":"MyOrderEventTriggerConfig",
    "MasterLabel":"MyOrderEventTriggerConfig",
    "PlatformEventConsumerId": "Apex_Trigger_Id",
    "PartitionKey": "Order_Event__e.Order_Number__c",
    "NumPartitions": "3"
}
```

## Example: Metadata API for the EventUuid Partition Key Field

This example shows the definition of PlatformEventSubscriberConfig in Metadata API for the `EventUuid` standard field specified in `partitionKey` and three partitions specified in `numPartitions`. The `platformEventConsumer` field is the name of the Apex trigger.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventSubscriberConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>MyOrderEventTriggerConfig</masterLabel>
    <platformEventConsumer>MyOrderEventTrigger</platformEventConsumer>
    <numPartitions>3</numPartitions>
    <partitionKey>EventUuid</partitionKey>
</PlatformEventSubscriberConfig>

```

This `package.xml` manifest file references the PlatformEventSubscriberConfig component.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <name>PlatformEventSubscriberConfig</name>
        <members>MyOrderEventTriggerConfig</members>
    </types>
    <version>62.0</version>
</Package>


```

## Example: Metadata API for a Custom Partition Key Field

This example shows the definition of PlatformEventSubscriberConfig in Metadata API for the `Order_Number__c` custom field that is specified in `partitionKey` and three partitions specified in `numPartitions`. The `platformEventConsumer` field is the name of the Apex trigger.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventSubscriberConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>MyOrderEventTriggerConfig</masterLabel>
    <platformEventConsumer>MyOrderEventTrigger</platformEventConsumer>
    <numPartitions>3</numPartitions>
    <partitionKey>Order_Event__e.Order_Number__c</partitionKey>
</PlatformEventSubscriberConfig>

```

This `package.xml` manifest file references the PlatformEventSubscriberConfig component.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <name>PlatformEventSubscriberConfig</name>
        <members>MyOrderEventTriggerConfig</members>
    </types>
    <version>62.0</version>
</Package>
```

**See Also**  


-   [*Metadata API Developer Guide*: PlatformEventSubscriberConfig](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventsubscriberconfig.htm)
-   [*Tooling API Developer Guide*: PlatformEventSubscriberConfig](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventsubscriberconfig.htm)

