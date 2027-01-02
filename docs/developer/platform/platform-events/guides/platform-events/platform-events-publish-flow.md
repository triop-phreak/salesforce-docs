---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee950df2c20f7fd160f716a8ffc883dd88919a2bd030838dddf66d36c8ba92c4
title: Publish Event Messages with Flows
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-publish-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f77c46987d595846c6fda8ebc0c1041b8193d6987aac6cfd3d0d084c51deb4b
products:
  - Salesforce Platform
---

# Publish Event Messages with Flows

Use flows to publish event messages from a Salesforce app as part of some user interaction, an automated process, Apex, or workflow action.

To publish event messages, add a Create Records element to the appropriate flow. Where you'd usually pick an object to create, select the custom platform event.

For example, here’s how to configure a Create Records element that publishes a Printer Status platform event message. This example assumes that the Printer Status platform event is defined in your org and that the event has these custom fields.

-   Printer Model (Text)
-   Serial Number (Text)
-   Ink Status (Text)

1.  For How Many Records to Create, choose **One**.

2.  For How to Set the Record Fields, choose **Use separate variables, resources, and literal values**.

3.  For Object, enter `Printer` and select **Printer Status**.

4.  Set these field values.

    |Field|Value|
    |-----|-----|
    |Printer Model|XZO-5|
    |Serial Number|12345|
    |Ink Status|Low|

    ![Create Records element in Flow Builder](https://developer.salesforce.com/media/platform-events/vpm_event_publish_low_ink.png)

5.  Save and activate the flow.


**See Also**  


-   [*Salesforce Help*: Flows](https://help.salesforce.com/articleView?id=flow.htm)

