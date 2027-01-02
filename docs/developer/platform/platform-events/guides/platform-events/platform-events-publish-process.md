---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c03c32bcc1508d4338ccccf4ca2e22e88b0d7ebe33a1b5dbf33ef476aa5d2f3c
title: Publish Event Messages with Processes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-publish-process.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a30f5c8f152604e1a10e0bed3fd1023b145ea552d77fc4f7f3fcd923911a6058
products:
  - Salesforce Platform
---

# Publish Event Messages with Processes

Use Process Builder to publish event messages from a Salesforce app as part of an automated process.

To publish event messages, add a Create a Record action to the appropriate process. Where you'd usually pick an object to create, select the custom platform event.

**tip:** If a platform event is configured to publish immediately, the process publishes each event message outside of the database transaction. If the transaction fails and is rolled back, the event message is still published and can’t be rolled back. So if you see an informational message under the selected platform event, consider whether you want the process to publish an event message only after the transaction commits successfully.

For example, here’s how to configure a Create a Record action that publishes a Low Ink event message. This example assumes that the Low Ink platform event is defined in your org and that the event has these custom fields.

-   Printer Model (Text)
-   Serial Number (Text)
-   Ink Percentage (Number)

1.  For Record Type, enter `low` and select **Low Ink**.

2.  Set the field values.

    |Field|Type|Value|
    |-----|----|-----|
    |Printer Model|String|XZO-5|
    |Serial Number|String|12345|
    |Ink Percentage|Number|0.2|

    ![Process Builder create a record action](https://developer.salesforce.com/media/platform-events/pb_event_publish_low_ink.png)

3.  Save the action and activate the process.


**See Also**  


-   [*Salesforce Help*: Process Builder](https://help.salesforce.com/articleView?id=process_overview.htm)

-   [Decoupled Publishing and Subscription](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-considerations-decoupled-processes.md)
-   [Platform Event Fields](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-define-ui.md)

