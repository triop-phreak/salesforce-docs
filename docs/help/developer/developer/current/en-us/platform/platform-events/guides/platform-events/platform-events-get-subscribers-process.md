---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e300e13bb0351c22edcb1e2be6fed132aaa15914597a0e7b46303adde96821a
title: Obtain Processes That Subscribe to a Platform Event in Metadata API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-get-subscribers-process.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-get-subscribers-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df60869ed98e1b9f883e3a4573fd642a63c6dfade0554cf6d22b64e594a2d4e1
products:
  - Salesforce Platform
---

# Obtain Processes That Subscribe to a Platform Event in Metadata API

Use Metadata API to retrieve all processes subscribed to a platform event.

1.  Retrieve all event subscriptions in your org with this sample package manifest.

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <Package xmlns="http://soap.sforce.com/2006/04/metadata">
       <types>
          <members>*</members>
          <name>EventSubscription</name>
       </types>
       <version>45.0</version>
    </Package>
    ```

2.  In each .subscription file, look at the `referenceData` parameter. The value is the API name of a process.



## Example

In this .subscription file, referenceData points to version 4 of the Printer_Management process.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<EventSubscription xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <eventType>Printer_Status__e</eventType>
    <referenceData>Printer_Management_4</referenceData>
</EventSubscription>
```

