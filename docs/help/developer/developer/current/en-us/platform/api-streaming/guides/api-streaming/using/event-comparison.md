---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd9ee45e16fb88beca51bbaff5800bec59e2af9c8b1748966a82248b24c37787
title: Streaming Event Features
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/event-comparison.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/event-comparison.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bc0b0f40605b126a9bd90cc1c5f51217cb454322469c1b96d997d653975aa1b
products:
  - Salesforce Platform
---

# Streaming Event Features

The Lightning Platform offers several types of streaming events. To determine which event meets your use case, compare the features of the various events.

**important:** PushTopic and generic events are legacy products. Salesforce no longer enhances them with new features and provides limited support for them. Instead of PushTopic events, consider using Change Data Capture events. Instead of generic events, consider using Platform Events. To learn about Change Data Capture events, see the [Change Data Capture Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm) and the [Change Data Capture Basics](https://trailhead.salesforce.com/content/learn/modules/change-data-capture) Trailhead module. To learn about Platform Events, see [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm) and the [Platform Events Basics Trailhead module](https://trailhead.salesforce.com/content/learn/modules/platform_events_basics).

|Feature|Change Data Capture Event|Platform Event|PushTopic Event (Legacy)|Generic Event (Legacy)|
|:------|:-----------------------:|:------------:|------------------------|:--------------------:|
|Define a custom schema as strongly typed fields|N/A|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|N/A|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|
|Include user-defined payloads|N/A|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|N/A|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|
|Publish custom events via one or more APIs|N/A|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|N/A|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|
|Publish events via Apex|N/A|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|N/A|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|
|Publish declaratively using Process Builder and Flow Builder|N/A|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|N/A|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|
|Publish to specific users|N/A|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|N/A|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|
|Subscribe via CometD using JavaScript, Java, and other languages|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|
|Subscribe via Pub/Sub API|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|
|Subscribe via Apex triggers|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|
|Filter subscriptions|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|
|Receive auto-published event notifications for Salesforce record changes|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|N/A|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|N/A|
|Choose the fields to include in event notifications for Salesforce record changes|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|N/A|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|N/A|
|Receive a versioned event schema|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|
|Get field-level security|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|
|Get record-sharing support|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|N/A|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|N/A|
|Encrypt field data with Shield Platform Encryption|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|![No](https://developer.salesforce.com/media/api-streaming/x_16.png)|
|Replay retained event notifications|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|![Yes](https://developer.salesforce.com/media/api-streaming/checkmark_16.png)|
|Event retention period|3 days|3 days^(\*)|1 day|1 day|

^(\*) Standard-volume platform events are retained for 1 day.

**See Also**  


-   [*Platform Events Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro_emp.htm)
-   [*Change Data Capture Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm)

