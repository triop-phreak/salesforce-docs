---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89bf3d662e4f3080f5362d7ba88e2f49bd310379e0bcb6c336fc705e8e6a0405
title: TimelineViewConfiguration__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-timelineviewconfiguration__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-timelineviewconfiguration__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95674a6ddf03540d28b62780669852566b85cc32cc45df77f8ff2807363d06a2
products:
  - Health
---

# TimelineViewConfiguration__c

Represents an event type on the timeline view in the patient care console.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Active__c

-   **Type**: boolean
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this field appears on the timeline.

### Configuration_Target__c

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted Picklist, Sort, Update
-   **Description**: Picklist used to select which timelines the record targets. You can create one configuration record for patient communities and one for the Health Cloud console. To show the same fields in both the Health Cloud console and the community, select both options.

### DetailField__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Information from this field appears in the hover view on the timeline.

### FilterCriterion__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the collection of filters that apply to this configuration.

### FriendlyName__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The human-readable name of the timeline view configuration.

### GraphicalIcon__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The icon used to depict the event on the timeline.

### HoverFieldName__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Enter up to seven comma-separated field names from the object you want to display. The values from this field appear as hover Hover Field Name text for an event on the timeline. For example, you can display fields like the due date, performer name, status, and the related problem for tasks. Make sure to use the API field name and not the field label. Valid field types are `Date`, `Combobox`, `Number`, `Picklist`, and `Text`.

### LastReferencedDate__c

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LanguageCode__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Code for the language of the item on the timeline.

### Language__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist Sort, Update
-   **Description**: Language used for the item on the timeline.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of the timeline view configuration. Limit: 255 characters.

### ObjectCategory__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the category of objects that this event is related to. By default, all pre-configured objects are either `Engagement Data` or `Medical Record Data`.

### ObjectName__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the object.

### PatientAccountLookup__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The API name of the field that looks up to Account (Patient). The default for this field is Account__c.

### PositionField__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date or datetime field that the system uses to position the event horizontally on the correct date on the timeline.

### ShowOnLoad__c

-   **Type**: boolean
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Controls the option to only show a subset of events when the timeline first appears in the console.

### SortOrder__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Indicates the vertical order that the events appear when there are other events with the same date on the timeline.

