---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d61080d54b02874867c12b674611b4dd0827df99d1d352996a17783209dd76a4
title: Fields on Event and Task (Activity)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/health-task-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-task-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93584e9ba699e395e937a31af2c3d0f79d87bcf33fba308c8ef39ad40789fa87
products:
  - Health
---

# Fields on Event and Task (Activity)

Custom fields extend the standard Event and Task objects to represent information about an individual’s activities.

## Fields

**note:** The fields described here belong to both the Event and Task objects. However, in Object Manager, you can find these fields on the Activity object, not the Event or Task objects. This difference is because the Activity object is a supertype entity that includes the Event and Task objects. When Activity records are created, those records are saved as Event or Task records in the API. For more information about this relationship, see the [Tasks & Events Data Model](https://architect.salesforce.com/design/architecture-gallery/platform-task-events-data-model) on the Salesforce Architects site.

### Age__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The age of the activity.

### CarePlanGoal__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the intended objectives of carrying out a care plan.

    This field is a relationship field.

-   **Relationship Name**: CarePlanGoal__r
-   **Relationship Type**: Lookup
-   **Refers To**: CarePlanGoal__c

### CarePlanProblem__c

-   **Type**
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the conditions, problems, concerns, diagnoses, and so on, whose management and mitigation are handled by this plan.

    This field is a relationship field.

-   **Relationship Name**: CarePlanProblem__r
-   **Relationship Type**: Lookup
-   **Refers To**: CarePlanProblem__c

### CarePlanTemplate__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The care plan template associated with this activity.

    This field is a relationship field.

-   **Relationship Name**: HealthCloudGA__CarePlanTemplate__r
-   **Relationship Type**: Lookup
-   **Refers To**: HealthCloudGA__CarePlanTemplate__c

### Category__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the type of activity.
-   **Possible values**:

    -   `Counselling`
    -   `Diagnosis`
    -   `Exercise`
    -   `Vaccination`

### Conditions_Status__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Represents the individual’s current condition related to this activity.
-   **Possible values**:

    -   `Asymptomatic`
    -   `Asymptomatic - Declined to Participate`
    -   `Cured`
    -   `Evaluated - No Risk`
    -   `Symptomatic`
    -   `Symptomatic - Declined to Participate`

### Contract_Tracing_Status__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Represents the individual’s contract tracing status related to this activity.
-   **Possible values**:

    -   `Completed`
    -   `In Progress`
    -   `Incoming`
    -   `No Response`

### Gender__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The individual’s gender.
-   **Possible values**:

    -   `Decline to Specify`
    -   `Female`
    -   `Male`
    -   `Other`

### Monitored_at_Home__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Indicates whether the activity was monitored at the individual’s home.
-   **Possible values**:

    -   `No`
    -   `Yes`

### SortOrder___c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The order in which the task appears among other tasks associated with a goal.

### TaskType__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The list of healthcare-related tasks configured in the org.
-   **Default value**: `Uncategorized`
-   **Possible values**:

    -   `Administrative`
    -   `Clinical`
    -   `Other`
    -   `Uncategorized`

### Testing_Status__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The individual’s testing status related to this activity.
-   **Possible values**:

    -   `Negative Test`
    -   `Positive Test`
    -   `Test Results Pending`
    -   `Test Scheduled`
    -   `Testing Recommended`
    -   `Unknown`

