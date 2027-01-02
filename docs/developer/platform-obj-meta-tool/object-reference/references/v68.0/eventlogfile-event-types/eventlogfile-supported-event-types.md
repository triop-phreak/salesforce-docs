---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af7c8b64f3ec706be74bc12f09bd41d2698191df2422f44372720353391b4188
title: EventLogFile Supported Event Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/eventlogfile-supported-event-types.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/eventlogfile-supported-event-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce777d9b291045c224306aae9c05c7e920c4a1cb1ba7a0047f4d3c2fffc7c15c
products:
  - Salesforce Platform
---

# EventLogFile Supported Event Types

The `EventType` field in the EventLogFile object supports these events. Some common fields, such as `CPU_TIME` and `RUN_TIME`, can have null or zero values depending on how the events are generated for a given feature. Sometimes, three quotation marks appear around event data containing special characters in the CSV file. The third quotation mark is necessary for tools and applications to parse the field data at the correct field value boundary.

We generate some text messages in quotes, as in `"example message"`. To preserve the original value, we add two more quotes and the final value looks like `"""example message"""` in the CSV file.

**note:** The Apex Unexpected Exception, API Total Usage, CORS Violation Record, CSP Violation, Hostname Redirects, Insecure External Assets, Login, and Logout events are available in supported Salesforce editions at no additional cost. To purchase the remaining event types, contact Salesforce.
