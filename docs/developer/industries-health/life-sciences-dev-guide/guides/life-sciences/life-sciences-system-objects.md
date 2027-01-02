---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d794bd0da3c38c157f9933350b12fafbb75a41ebbf7c8d87521a4548fcc12ba3
title: System Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-system-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-system-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e0aaf7c2c6b61474d54414ae64377f44a4b633430e383aa27290c766b15b935
products:
  - Life Sciences
---

{% include "../../../shared/partials/resource-lsc-customer-engagement-lists.md" %}

# System Objects

System objects are related to core system functionality used by Life Sciences Cloud for Commercial Engagement.

## Integration Job Run

Stores details of scheduled integration jobs, including start and end times, job status, and a summary of records processed. This information enables administrators to monitor job performance, identify issues promptly, and maintain integration workflows efficiently by providing a centralized view of job statuses and outcomes. For example, store details of an integration job that syncs healthcare provider and healthcare organization records from an external system to the Salesforce Life Sciences data model.

![Integration Job Run entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_system_objects_integration_job_run_data_model.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/system-objects-integration-job-run.html).

## Trigger Handlers

Triggers handlers respond to specific events or triggers within the Life Sciences Cloud. A trigger is an event that signals the need for some action to occur, and the handler is the function that executes in response to that event.

![Trigger Handlers entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_system_objects_trigger_handlers_data_model.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/system-objects-trigger-handlers.html).

## User and Device Management

The user and device management objects store additional information about users and mobile devices associated with users.

![User and Device Management entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_user_and_device_management.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/system-objects-user-and-device-management.html).

## System Objects in Life Sciences Customer Engagement

{{ resource-lsc-customer-engagement-lists-system-objects }}

To learn more about all objects used in Life Sciences, see [Life Sciences Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).
