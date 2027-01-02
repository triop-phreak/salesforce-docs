---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1273835492a3cb4d9d69dd4703f6ccd7855dcdad613376a44de9b744d665bcab
title: CareBnftVrfyRqstStsChgEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/life-sciences/sforce-api-objects-carebnftvrfyrqststschgevent.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-carebnftvrfyrqststschgevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce427df5d1b78d45f9916ef7d3bffa80e42d6ddeb49df09838528946a715a7c3
products:
  - Life Sciences
---

# CareBnftVrfyRqstStsChgEvent

 Notifies subscribers of changes to the status of a care benefit verify request. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Special Access Rules

This object is available to users with Manage Pharmacy Benefits Verification and Health Cloud Starter (for Life Sciences Cloud) or Health Cloud Foundation (for Health Cloud) permission set.

## Fields

### EventCreationDateTime

-   **Type**: dateTime
-   **Properties**: Create, Nillable
-   **Description**: The date and time when the event was created.

### RecordIdentifier

-   **Type**: string
-   **Properties**: Create
-   **Description**: The identifier of the associated care benefit verify request record.

### Status

-   **Type**: string
-   **Properties**: Create
-   **Description**: Specifies the status of a care benefit verify request.

