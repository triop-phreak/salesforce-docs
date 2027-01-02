---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39486281a250e3ee6c3d3b3df45ab7532d7399bae538d255ba4d1e8c9ee403e1
title: cgcloud__Job_Definition_Template__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__job-definition-template__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-definition-template__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c764d17e2f2118d22d0d6aed4939c0b946588992b64c4741110011a99cfb0f7e
products:
  - Consumer Goods
---

# cgcloud__Job_Definition_Template__c

Stores the definition of the questions or product surveys that are available in the system. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgcloud__Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the template is active.
-   **Default value**: `true`

### cgcloud__Consider_Max_Value__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Controls whether the maximum value of the current job definition template is to be considered.
-   **Default value**: `false`

### cgcloud__Consider_Min_Value__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Controls whether the minimum value of the current job definition template is to be considered.
-   **Default value**: `false`

### cgcloud__Data_Type__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Reference to the data type that's used as an answer in the respective job.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Data_Type__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Data_Type__c

### cgcloud__Description_Language_1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 1.

### cgcloud__Description_Language_2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 2.

### cgcloud__Description_Language_3__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 3.

### cgcloud__Description_Language_4__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 4.

### cgcloud__Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Description based on the user-specified language.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    CASE($User.cgcloud__Language_Postfix__c,
          "Language1", cgcloud__Description_Language_1__c,
          "Language2", BLANKVALUE(cgcloud__Description_Language_2__c,cgcloud__Description_Language_1__c),
          "Language3", BLANKVALUE(cgcloud__Description_Language_3__c,cgcloud__Description_Language_1__c),
          "Language4", BLANKVALUE(cgcloud__Description_Language_4__c,cgcloud__Description_Language_1__c),
          cgcloud__Description_Language_1__c)
    
    ```


### cgcloud__Job_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Reference to the job template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Job_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Job_Template__c

### cgcloud__Max_Date_Policy__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Controls the validation of date fields when answering questions or surveys on CAS OnPremise mobile devices.
-   **Possible values**:

    -   `MaxDate`
    -   `MinDate`
    -   `NextYear`
    -   `Today`

### cgcloud__Max_Value__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Maximum value for the answer of the current job definition template.

### cgcloud__Measure_Type__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Measure Type of the referenced Job Definition Template.
-   **Default value**: `Store`
-   **Possible values**:

    -   `POS`
    -   `Store`

### cgcloud__Min_Date_Policy__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Controls the validation of date fields when answering questions or surveys on CGCloud OnPremise mobile devices.
-   **Possible values**:

    -   `MaxDate`
    -   `MinDate`
    -   `NextYear`
    -   `Today`

### cgcloud__Min_Value__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Minimum value for the answer of the current job definition template.

### cgcloud__Perfect_Store_Question__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Defines whether a question is to be considered relevant to determine the perfect store index of a call.
-   **Default value**: `false`

### cgcloud__Picture_Taking__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether a picture can be taken for this question during call execution on mobility devices. **Note**: This is relevant only for Question.
-   **Default value**: `false`

### cgcloud__Presetting__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the prepopulation of the corresponding attribute in the activity job defintion template (Job_DL_Job_Definition_Template) that's used to control the activity specific to the presetting of the answer in the call.
-   **Default value**: `None`
-   **Possible values**:

    -   `LastValue`
    -   `None`
    -   `TargetValue`

### cgcloud__Primary_Survey_Policy__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Allows specification of three primary product survey questions that's used for discrepancy survey in a matrix-type display on the CAS OnPremise mobility devices.
-   **Possible values**:

    -   `Distribution`
    -   `Facings`
    -   `PriceSurvey`
    -   `PromotionParticipation`
    -   `PlacementOfDisplay`
    -   `QualityOfDisplay`
    -   `AssetPlacement`

### cgcloud__Competitor_Relevant__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Response to collate competitor information related to (placement or price) of products or promotions.

### cgcloud__Product_Reference__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Controls whether the survey is about products. If there's no product reference, then dynamic is true. The string (length 1) options are 0 and 1.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    cgcloud__Job_Template__r.cgcloud__Product_Reference__c
    ```


### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Sales org to which the job definition template belongs.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

### cgcloud__Save_Presetting__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Controls whether preset answers are to be automatically stored when completing the call. Note regarding restrictions of save presetting: In the back end, the save presetting is currently restricted to the Last Value presetting in questions and surveys. On mobility devices, the save presetting is currently restricted to surveys only (considering the Last Value and Target Value presetting).
-   **Default value**: `false`

### cgcloud__Short_Description_Language_1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 1.

### cgcloud__Short_Description_Language_2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 2.

### cgcloud__Short_Description_Language_3__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 3.

### cgcloud__Short_Description_Language_4__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of language 4.

### cgcloud__Short_Description__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Description based on the user-specified language.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    CASE($User.cgcloud__Language_Postfix__c,
          "Language1", cgcloud__Short_Description_Language_1__c,
          "Language2", BLANKVALUE(cgcloud__Short_Description_Language_2__c,cgcloud__Short_Description_Language_1__c),
          "Language3", BLANKVALUE(cgcloud__Short_Description_Language_3__c,cgcloud__Short_Description_Language_1__c),
          "Language4", BLANKVALUE(cgcloud__Short_Description_Language_4__c,cgcloud__Short_Description_Language_1__c),
          cgcloud__Short_Description_Language_1__c)
    
    ```


### cgcloud__Sort__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Used for sorting. For example, when manually adding questions during call execution on the CAS OnPremise mobile solution.

### cgcloud__Step_Size__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Controls the stepper for numeric fields when answering questions or surveys on CAS OnPremise mobile devices.

### cgcloud__Survey_Identification__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Used by mobility to store survey identification values.
-   **Possible values**:

    -   `Distribution`
    -   `Facings`
    -   `POS Distribution`
    -   `POS Facings`
    -   `POS Price`
    -   `Price`

### cgcloud__Target_Value_Column__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the target value column of primary surveys (configured via Primary_Survey_Policy).
-   **Possible values**:

    -   `0`—None
    -   `1`—Facing
    -   `2`—PriceSurvey
    -   `3`—Distribution

### cgcloud__Use_Stepper__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Defines whether the stepper is used.
-   **Default value**: `false`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Job_Definition_Template__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Job_Definition_Template__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Job_Definition_Template__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Job_Definition_Template__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Job_Definition_Template__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

