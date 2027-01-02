---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31e8f78eaef7a50df19029d315c0eb0911d5f03ccb645b99c1e3173d033169c6
title: ProviderActivityMeasureType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-provideractivitymeasuretype.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-provideractivitymeasuretype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffa52abdf0bc7f159b14376f338d594015e96e51dc83da06306d66d0f7e4ab52
products:
  - Life Sciences
---

# ProviderActivityMeasureType

Represents the details of the activity goal measure type. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ActivityAccountField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the account associated with the activity.

### ActivityObject

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the activity to be measured for the account.
-   **Possible values**:

    -   `ExpenseParticipant`—Expense Participant
    -   `Knowledge__ka`—Knowledge
    -   `Knowledge__kav`—Knowledge
    -   `LifeScienceEmail`—Life Science Email
    -   `ProviderVisit`—Provider Visit
    -   `ProviderVisitProdDetailing`—Product Details
    -   `Visit`
    -   `cdpactvstrgptnr__ActivationPlatformCredential__mdt`—ActivationPlatformCredential
    -   `customcontentversion__c`—customcontentversion
    -   `lsc4ce__AdminConsoleMenuItem__mdt`—Admin Console Menu Item

### ActivityParentObjRelaField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the parent lookup relationship of the activity.

### ActivityParentObject

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the parent object of the activity.
-   **Possible values**:

    -   `Knowledge__ka`—Knowledge
    -   `Knowledge__kav`—Knowledge
    -   `ProviderVisit`—Provider Visit
    -   `Visit`
    -   `cdpactvstrgptnr__ActivationPlatformCredential__mdt`—ActivationPlatformCredential
    -   `customcontentversion__c`—customcontentversion
    -   `lsc4ce__AdminConsoleMenuItem__mdt`—Admin Console Menu Item

### ActivityProductField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the product associated with the activity.

### ActivityTerritoryField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the territory associated with the activity.

### ActivityTypSchdStatusList

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status list of the scheduled activity type.

### ActivityTypeDtTmField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the date and time associated with the activity.

### ActivityTypeExclusionField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the activity type that is excluded from the activity plan.

### ActivityTypeField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the type of activity associated with the account.

### ActivityTypeFieldValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Stores the criteria to identify a specific activity type.

### ActivityTypeStatusField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the status of the activity.

### ActivityTypeStatusList

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The list of statuses associated with the activity.

### AggregatedActivityActualFld

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The API name of the field to which the actual activity count is copied.

### AggregatedActivitySchdField

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The API name of the field to which the scheduled activity goal count is copied.

### AggregatedGoalField

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The API name of the field to which the activity goal count is copied.

### AlertType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of alert that users see when a limit is reached for an account. Error prevents users from continuing, while Warning allows users to proceed.
-   **Possible values**:

    -   `Error`
    -   `Warning`

### Category

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the category of the activity goal measure type and determines the types of provider activity goal measure records that can reference the provider activity measure type record.
-   **Default value**: `ActivityGoal`
-   **Possible values**:

    -   `AccountUtilizationLimit`
    -   `ActivityGoal`
    -   `MonetaryCapLimit`

### Criteria

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The account utilization criteria configuration, in JSON format, for validation and total activity calculation.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API.

### DisplayOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ranks used to order the activity plan gauges on Account or Homepage.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Determines whether the activity is active (True) or not (False).
-   **Default value**: `false`

### Level1RelatedAccountObject

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the Account object associated with the activity.
-   **Possible values**:

    -   `Knowledge__ka`—Knowledge
    -   `Knowledge__kav`—Knowledge
    -   `Visit`
    -   `cdpactvstrgptnr__ActivationPlatformCredential__mdt`—ActivationPlatformCredential
    -   `customcontentversion__c`—customcontentversion
    -   `lsc4ce__AdminConsoleMenuItem__mdt`—Admin Console Menu Item

### Level2RelatedAccountObject

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the field that has a direct or indirect relationship to the Account object.

### Lvl1RelatedAccountObjField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the Account object associated with the activity measure.

### Lvl2RelatedAccountObjField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The field that contains the API name of the field that has a direct or indirect relationship to the activity.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label for the data change definition value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix that is associated with this object.

