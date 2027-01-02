---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa6cf4842e41f22f85d716c6f525b318683f43a6226154a211341439096eccd2
title: Find Uncaught Exceptions in Event Log Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-subscribe-apex-exception-log.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-apex-exception-log.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68ba2bce7a4f7ae922f5cdadaf7b45f5803ae43cf20a906409b20624aa47f451
products:
  - Salesforce Platform
---

# Find Uncaught Exceptions in Event Log Files

If an unhandled exception occurs during the execution of your platform event Apex trigger, you can get information about the exception using event log files in Event Monitoring. Examples of an unhandled exception include an uncatchable limit exception or an exception that the trigger doesn’t catch.

To retrieve information about the unhandled exception, query `EventLogFile`. The event type for unhandled exceptions is Apex Unexpected Exception Event Type (`ApexUnexpectedException`).

**See Also**  


-   [*Object Reference for the Salesforce Platform*: EventLogFile](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile.htm)
-   [*Object Reference for the Salesforce Platform*: Apex Unexpected Exception Event Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_apexunexpectedexception.htm)
-   [*Trailhead*: Event Monitoring](https://trailhead.salesforce.com/content/learn/modules/event_monitoring)

