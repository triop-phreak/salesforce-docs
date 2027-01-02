---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44e0a6052a2167de01bd520da5c0f15cbd11e9c76db56c55eb58c5890f3725ef
title: Marketing Planning and Operations Connect REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/references/generated-api-specs/connect-rest-api-marketing-planning-operations.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-marketing-planning-operations
source_site: developer.salesforce.com
content_type: documentation
content_hash: 392f73010539e33c9a0bf6a1db16e8f51153e0c281afadb264554b9c6eef7835
products:
  - Salesforce Platform
---
Marketing Planning and Operations Connect REST API

# Marketing Planning and Operations Connect REST API

REST resources for marketing tactics, goals, planning, and governance.

**Version:** v68.0

## Servers

*   `/services/data/v68.0`

## Operations

### GET Get Eligible Controls

`GET /connect/marketing-planning-operations/governance/eligible-compliance-controls`

Operation ID: `getEligibleComplianceControls`. Tags: Marketing Governance Resources.

Get a paginated list of compliance controls that can be added to governance reviews for a target record.

Get a paginated list of compliance controls that can be added to governance reviews for a target record.

#### Parameters

*   `isValidationControl` (query, boolean) Indicates which controls to return based on validation type. When `true`, returns validation controls. When `false`, returns non-validation controls. If omitted, returns all controls.
*   `name` (query, string) Searches compliance control names. Minimum two characters required.
*   `pageToken` (query, string) Token for retrieving the next page of results. Returned as `nextPageToken` in the previous response. If omitted, the first page is returned.
*   `reviewTargetId` (query, string, required) The ID of the marketing initiative to get eligible controls for.

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_EligibleComplianceControls`.
    
    _Example: eligible\_controls_ Eligible controls
    
    ```
    {
      "controls": [
        {
          "activeVersion": {
            "apiName": "test_2_control_V4",
            "description": "latest 4 version",
            "id": "18txx0000004CH6AAM",
            "name": "test_2_control_V4"
          },
          "apiName": "test_2_control",
          "id": "18Qxx0000004CAeEAM",
          "isValidationControl": false,
          "name": "test 2 control"
        },
        {
          "activeVersion": {
            "apiName": "test_4_control_V1",
            "id": "18txx0000004CKKAA2",
            "name": "test_4_control_V1"
          },
          "apiName": "test_4_control",
          "functionalType": "Marketing_ops",
          "id": "18Qxx0000004CDsEAM",
          "isValidationControl": false,
          "name": "test 4 control"
        }
      ],
      "name": "test",
      "totalCount": 2
    }
    ```
    

### POST Unlink Tactic Content

`POST /connect/marketing-planning-operations/tactics/content-removals`

Operation ID: `unlinkContent`. Tags: Marketing Tactics Resources.

Unlinks managed content from a marketing tactic or marketing tactic template.

Unlinks managed content from a marketing tactic or marketing tactic template.

#### Request body

Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_input_TacticContentUnlinkInput`.

_Example: content\_items_ Content items

```
{
  "entityId": "0XXxxxxxxxxxxxx",
  "linkedContentIds": [
    "0MCxxxxxxxxxxxx"
  ]
}
```

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_TacticContentActionOutput`.
    
    _Example: content\_action_ Content action
    
    ```
    {
      "sourceEntityId": "0YYxxxxxxxxxxxx",
      "sourceEntity": "MarketingTacticTemplate",
      "success": true,
      "count": 1,
      "message": "Successfully unlinked content from marketing tactic template",
      "errorCode": ""
    }
    ```
    

#### Code samples

_Example: Content Items · HTTP_

```
POST /services/data/v68.0/connect/marketing-planning-operations/tactics/content-removals
Content-Type: application/json

{
  "entityId": "0XXxxxxxxxxxxxx",
  "linkedContentIds": [
    "0MCxxxxxxxxxxxx"
  ]
}
```

### GET Get CMS Content Items

`GET /connect/marketing-planning-operations/tactics/{sourceMappingId}/content-links`

Operation ID: `getCmsContents`. Tags: Marketing Tactics Resources.

Get the CMS content items linked to a marketing tactic or marketing tactic template.

Get the CMS content items linked to a marketing tactic or marketing tactic template.

#### Parameters

*   `sourceMappingId` (path, string, required) Unique identifier of the marketing tactic or marketing tactic template whose linked CMS content items are to be retrieved.
*   `status` (query, string) Filters returned content items by lifecycle status. If specified, only items with the given status are returned. If omitted, the upstream API returns published content items.

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_ContentItemsCollectionOutput`.
    
    _Example: linked\_content\_items_ Linked content items
    
    ```
    {
      "contents": [
        {
          "managedContentId": "20Y000000000001AAA",
          "contentName": "Spring Campaign Email v2",
          "contentType": "cms_document",
          "version": "3",
          "relationshipType": "DEPENDENCY",
          "status": "Draft",
          "lastModifiedDate": "2026-04-15T10:30:00.000Z"
        },
        {
          "managedContentId": "20Y000000000002AAA",
          "contentName": "Product Launch Hero Image",
          "contentType": "cms_image",
          "version": "1",
          "relationshipType": "DEPENDENCY",
          "status": "Published",
          "lastModifiedDate": "2026-04-10T14:22:00.000Z"
        }
      ],
      "totalSize": 2
    }
    ```
    

### POST Update Actual Marketing Goal Value

`POST /connect/marketing-goals/{goalId}/actual-value`

Operation ID: `computeMarketingGoalValue`. Tags: Marketing Goals Resources.

Updates the actual value for a marketing goal by retrieving it from the associated semantic metric definition. Updates the goal’s actual value for non-financial goals or actual amount for financial goals.

Updates the actual value for a marketing goal by retrieving it from the associated semantic metric definition. Updates the goal’s actual value for non-financial goals or actual amount for financial goals.

#### Parameters

*   `goalId` (path, string, required) The ID of the marketing goal. Provide a 15- or 18-character Salesforce record ID.

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_MarketingGoalValue`.
    

### GET Get Compliance Status

`GET /connect/marketing-planning-operations/governance/compliance-status`

Operation ID: `getComplianceStatus`. Tags: Marketing Governance Resources.

Returns the compliance status for a campaign, marketing program, or marketing tactic.

Returns the compliance status for a campaign, marketing program, or marketing tactic.

#### Parameters

*   `targetId` (query, string, required) The ID of the campaign, marketing program, or marketing tactic to get the compliance status for.

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_ComplianceStatus`.
    
    _Example: compliant_ Compliant
    
    ```
    {
      "status": "Compliant"
    }
    ```
    
    _Example: no\_reviews_ No reviews
    
    ```
    {
      "status": "NotStarted"
    }
    ```
    

#### Code samples

_Example: Campaign status · HTTP_

```
GET /services/data/v68.0/connect/marketing-planning-operations/governance/compliance-status?targetId=701XXXXXXXXXX
```

### POST Update Marketing Goal

`POST /connect/marketing-goals`

Operation ID: `updateMarketingGoal`. Tags: Marketing Goals Resources.

Updates a marketing goal, including linking, changing, or unlinking the semantic metric definition that determines the source of the goal’s actual value.

Updates a marketing goal, including linking, changing, or unlinking the semantic metric definition that determines the source of the goal’s actual value.

#### Request body

Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_input_MarketingGoalInput`.

_Example: link\_semantic\_definition_ Link semantic definition

```
{
  "goalId": "1mqxx000000006TAAQ",
  "semanticDefinitionId": "1DOxx0000004CqZ",
  "operationType": "update"
}
```

_Example: unlink\_semantic\_definition_ Unlink semantic definition

```
{
  "goalId": "1mqxx000000006TAAQ",
  "semanticDefinitionId": null,
  "operationType": "update"
}
```

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_MarketingGoalSaveResult`.
    

#### Code samples

_Example: Link Semantic Definition · HTTP_

```
POST /services/data/v68.0/connect/marketing-goals
Content-Type: application/json

{
  "goalId": "1mqxx000000006TAAQ",
  "semanticDefinitionId": "1DOxx0000004CqZ",
  "operationType": "update"
}
```

_Example: Unlink Semantic Definition · HTTP_

```
POST /services/data/v68.0/connect/marketing-goals
Content-Type: application/json

{
  "goalId": "1mqxx000000006TAAQ",
  "semanticDefinitionId": null,
  "operationType": "update"
}
```

### GET Get Available Compliance Controls

`GET /connect/marketing-planning-operations/governance/available-controls`

Operation ID: `getMandatoryEligibleControls`. Tags: Marketing Governance Resources.

Retrieves compliance controls available to set as mandatory for campaigns, marketing programs, or marketing tactics.

Retrieves compliance controls available to set as mandatory for campaigns, marketing programs, or marketing tactics.

#### Parameters

*   `isValidationControl` (query, boolean) Indicates whether to include validation controls in the results.
*   `marketingHierarchyGroupDefId` (query, string) The ID of the marketing hierarchy group definition to filter results. Only controls not yet configured as mandatory for this group are returned.
*   `marketingHierarchyGroupNodeDefId` (query, string) The ID of the marketing hierarchy group node definition to filter results. Only controls not yet configured as mandatory for this node are returned.
*   `name` (query, string) Searches compliance control names. Minimum two characters required.
*   `pageToken` (query, string) Token for retrieving the next page of results. Returned as `nextPageToken` in the previous response. If omitted, the first page is returned.
*   `targetRecordTypeId` (query, string) The ID of the record type to filter results. Only controls not yet configured as mandatory for this record type are returned.
*   `targetType` (query, string, required) Specifies the type of target to configure mandatory controls for. The upstream v68 values are `Campaign`, `MarketingProgram`, and `Tactic`.

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_AvailableComplianceControls`.
    

### POST Link Tactic Content

`POST /connect/marketing-planning-operations/tactics/content-links`

Operation ID: `linkContent`. Tags: Marketing Tactics Resources.

Links managed content with a marketing tactic or marketing tactic template.

Links managed content with a marketing tactic or marketing tactic template.

#### Request body

Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_input_TacticContentLinkInput`.

_Example: content\_items_ Content items

```
{
  "entityId": "0XXxxxxxxxxxxxx",
  "linkedContentIds": [
    "0MCxxxxxxxxxxxx",
    "0MCyyyyyyyyyyyy"
  ]
}
```

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_TacticContentActionOutput`.
    
    _Example: content\_action_ Content action
    
    ```
    {
      "sourceEntityId": "0YYxxxxxxxxxxxx",
      "sourceEntity": "MarketingTacticTemplate",
      "success": true,
      "count": 1,
      "message": "Successfully linked 1 content item(s) to marketing tactic template",
      "errorCode": ""
    }
    ```
    

#### Code samples

_Example: Content Items · HTTP_

```
POST /services/data/v68.0/connect/marketing-planning-operations/tactics/content-links
Content-Type: application/json

{
  "entityId": "0XXxxxxxxxxxxxx",
  "linkedContentIds": [
    "0MCxxxxxxxxxxxx",
    "0MCyyyyyyyyyyyy"
  ]
}
```

### GET Marketing Program Hierarchy

`GET /connect/mkt-planning-ops/plan-on-a-page/data`

Operation ID: `getPlanOnPageData`. Tags: Marketing Planning Resources.

Retrieves a marketing program’s position in the planning hierarchy, showing its parent programs and child items. In `DETAIL` mode, retrieves the specified record’s detail view.

Retrieves a marketing program’s position in the planning hierarchy, showing its parent programs and child items. In `DETAIL` mode, retrieves the specified record’s detail view.

#### Parameters

*   `after` (query, string) Opaque cursor for the next page of direct child records. Pass `childrenNextCursor` from the previous hierarchy response.
*   `endDate` (query, string) Filters results to items with date ranges that overlap the specified end date. Use with `startDate` to define a date range.
*   `filterField` (query, string) The hierarchy field to filter by, such as `tier`. Use with `filterValue`.
*   `filterValue` (query, string) The value to match for `filterField`. Matching records and their ancestors are returned.
*   `objectApiName` (query, string) The API name of the object to retrieve records from. When omitted, returns all root programs. Required when using `recordId` or when `queryMode` is `DETAIL`.
*   `queryMode` (query, string) Specifies the response format. When set to `DETAIL`, returns the detail view for a single record. When omitted, returns the hierarchical tree structure.
*   `recordId` (query, string) The ID of the specific record to retrieve. Required when `queryMode` is `DETAIL`. Must be used with `objectApiName`.
*   `startDate` (query, string) Filters results to items with date ranges that overlap the specified start date. Use with `endDate` to define a date range.

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_PlanOnPageDataOutput`.
    
    _Example: hierarchy_ Hierarchy
    
    ```
    {
      "hierarchy": [
        {
          "id": "a0Bxx0000000001AAA",
          "objectApiName": "MarketingProgram",
          "label": "Q3 Product Launch",
          "startDate": "2026-07-01",
          "endDate": "2026-09-30",
          "tier": "Tier 1",
          "hasMoreChildNodes": false,
          "childNodes": [
            {
              "id": "a0Cxx0000000010AAA",
              "parentId": "a0Bxx0000000001AAA",
              "objectApiName": "MarketingGoal",
              "label": "Increase Awareness",
              "startDate": "2026-07-01",
              "endDate": "2026-08-15",
              "tier": "Goal",
              "hasMoreChildNodes": false,
              "childNodes": []
            },
            {
              "id": "701xx0000000020AAA",
              "parentId": "a0Bxx0000000001AAA",
              "objectApiName": "Campaign",
              "label": "Summer Email Campaign",
              "startDate": "2026-07-15",
              "endDate": "2026-09-30",
              "tier": "Email",
              "hasMoreChildNodes": false,
              "childNodes": []
            }
          ]
        }
      ],
      "tiers": [
        {
          "value": "Tier 1",
          "objectApiName": "MarketingProgram"
        },
        {
          "value": "Goal",
          "objectApiName": "MarketingGoal"
        },
        {
          "value": "Email",
          "objectApiName": "Campaign"
        }
      ]
    }
    ```
    
    _Example: detail_ Detail
    
    ```
    {
      "details": {
        "recordId": "a0Bxx0000000001AAA",
        "fields": [
          {
            "label": "Name",
            "value": "Q3 Product Launch",
            "apiName": "Name",
            "isEditable": true
          },
          {
            "label": "Description",
            "value": "Flagship launch program",
            "apiName": "Description",
            "isEditable": true
          },
          {
            "label": "Stage",
            "value": "In Progress",
            "apiName": "Stage",
            "isEditable": true
          },
          {
            "type": "additionalFields",
            "fields": [
              {
                "label": "Start Date",
                "value": "2026-07-01",
                "apiName": "StartDate",
                "isEditable": true
              },
              {
                "label": "End Date",
                "value": "2026-09-30",
                "apiName": "EndDate",
                "isEditable": true
              },
              {
                "label": "Created",
                "value": "2026-06-01T10:00:00Z",
                "isEditable": false
              },
              {
                "label": "Modified",
                "value": "2026-06-10T14:30:00Z",
                "isEditable": false
              }
            ]
          }
        ]
      }
    }
    ```
    
    _Example: custom\_component_ Custom component
    
    ```
    {
      "details": {
        "component": "c-my-custom-detail-view",
        "recordId": "a0Bxx0000000001AAA"
      }
    }
    ```
    

#### Code samples

_Example: Hierarchy: all root programs · HTTP_

```
GET /services/data/v68.0/connect/mkt-planning-ops/plan-on-a-page/data
```

_Example: Hierarchy: date range · HTTP_

```
GET /services/data/v68.0/connect/mkt-planning-ops/plan-on-a-page/data?objectApiName=MarketingProgram&startDate=2026-01-01&endDate=2026-12-31
```

_Example: Detail: one record · HTTP_

```
GET /services/data/v68.0/connect/mkt-planning-ops/plan-on-a-page/data?queryMode=DETAIL&objectApiName=MarketingProgram&recordId=a0Bxx0000000001AAA
```

### POST Create Reviews

`POST /connect/marketing-planning-operations/governance/reviews`

Operation ID: `createReviews`. Tags: Marketing Governance Resources.

Creates standing review obligations for marketing initiatives that must be periodically validated against regulatory or contractual standards.

Creates standing review obligations for marketing initiatives that must be periodically validated against regulatory or contractual standards.

#### Request body

Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_input_ReviewsInput`.

_Example: two\_reviews_ Two reviews

```
{
  "reviewTargetId": "701xx0000000001AAA",
  "reviews": [
    {
      "reviewContextId": "1cKxx0000000001AAA",
      "defaultReviewerId": "005xx0000000001AAA",
      "instructions": "Please review the campaign for compliance with policy XYZ."
    },
    {
      "reviewContextId": "1cKxx0000000002AAA",
      "defaultReviewerId": "005xx0000000002AAA"
    }
  ]
}
```

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_Reviews`.
    
    _Example: created\_reviews_ Created reviews
    
    ```
    {
      "isSuccess": true,
      "reviewIds": [
        "1rR00000000ZV",
        "1rR00000000AX"
      ]
    }
    ```
    

#### Code samples

_Example: Two Reviews · HTTP_

```
POST /services/data/v68.0/connect/marketing-planning-operations/governance/reviews
Content-Type: application/json

{
  "reviewTargetId": "701xx0000000001AAA",
  "reviews": [
    {
      "reviewContextId": "1cKxx0000000001AAA",
      "defaultReviewerId": "005xx0000000001AAA",
      "instructions": "Please review the campaign for compliance with policy XYZ."
    },
    {
      "reviewContextId": "1cKxx0000000002AAA",
      "defaultReviewerId": "005xx0000000002AAA"
    }
  ]
}
```

### POST Create Review Executions

`POST /connect/marketing-planning-operations/governance/review-executions`

Operation ID: `runGovernance`. Tags: Marketing Governance Resources.

Creates review execution records for all reviews associated with a marketing initiative.

Creates review execution records for all reviews associated with a marketing initiative.

#### Request body

Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_input_ReviewExecutionsInput`.

_Example: review\_target_ Review target

```
{
  "reviewTargetId": "001xx000003GcDvAAK"
}
```

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_ReviewExecutions`.
    
    _Example: executions\_created_ Executions created
    
    ```
    {
      "isSuccess": true
    }
    ```
    

#### Code samples

_Example: Review Target · HTTP_

```
POST /services/data/v68.0/connect/marketing-planning-operations/governance/review-executions
Content-Type: application/json

{
  "reviewTargetId": "001xx000003GcDvAAK"
}
```

### POST Create Marketing Tactic from Template

`POST /connect/marketing-planning-operations/tactics`

Operation ID: `createTacticFromTemplate`. Tags: Marketing Tactics Resources.

Create a marketing tactic from a marketing tactic template. The tactic copies the template details and links its existing managed content items.

Create a marketing tactic from a marketing tactic template. The tactic copies the template details and links its existing managed content items.

**Implementation Note:** The API copies the template information and creates links to the same managed content items for the new tactic.

#### Request body

Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_input_TacticFromTemplateInput`.

_Example: existing\_content\_links_ Existing content links

```
{
  "tacticTemplateId": "0TaXX0000000001AAA",
  "tacticParentId": "0wxXX0000000001AAA"
}
```

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_TacticFromTemplate`.
    
    _Example: created\_tactic_ Created tactic
    
    ```
    {
      "tacticId": "a0Txx0000000001AAA",
      "name": "Product Announcement Email Template",
      "isSuccess": true,
      "message": "Tactic created successfully from template."
    }
    ```
    

#### Code samples

_Example: Existing Content Links · HTTP_

```
POST /services/data/v68.0/connect/marketing-planning-operations/tactics
Content-Type: application/json

{
  "tacticTemplateId": "0TaXX0000000001AAA",
  "tacticParentId": "0wxXX0000000001AAA"
}
```

### POST Create Compliance Control Scope

`POST /connect/marketing-planning-operations/governance/compliance-control-scopes`

Operation ID: `createComplianceControlScopes`. Tags: Marketing Governance Resources.

Creates compliance control scope records that specify which compliance controls are mandatory for different types of business records.

Creates compliance control scope records that specify which compliance controls are mandatory for different types of business records.

#### Request body

Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_input_ComplianceControlScopeInput`.

_Example: three\_scope\_mappings_ Three scope mappings

```
{
  "complianceControlScopeItems": [
    {
      "complianceControlId": "18Q5g00000F3G4HIJEAW",
      "scopeTargetType": "MarketingProgram",
      "isActive": true,
      "defaultReviewerId": "005xx0000000001AAA",
      "marketingHierarchyGroupNodeDefId": "0mD5g000000ABCDEAU",
      "marketingHierarchyGroupDefId": "0mD5g000000ABCDEAU",
      "targetRecordTypeId": "record_type_id"
    },
    {
      "complianceControlId": "18Q5g00000F3G4HIJEAW",
      "scopeTargetType": "Campaign",
      "isActive": true,
      "defaultReviewerId": "005xx0000000001AAA",
      "targetRecordTypeId": "record_type_id"
    },
    {
      "complianceControlId": "18Q5g00000F3G4HIJEdedeAW",
      "scopeTargetType": "Tactic",
      "isActive": true,
      "defaultReviewerId": "005xx0000000001AAA",
      "targetRecordTypeId": "record_type_id"
    }
  ]
}
```

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_ComplianceControlScope`.
    
    _Example: created\_scopes_ Created scopes
    
    ```
    {
      "isSuccess": true,
      "complianceControlScopeIds": [
        "0CCS000000000001AAA",
        "0CCS000000000002AAA",
        "0CCS000000000003AAA"
      ]
    }
    ```
    

#### Code samples

_Example: Three Scope Mappings · HTTP_

```
POST /services/data/v68.0/connect/marketing-planning-operations/governance/compliance-control-scopes
Content-Type: application/json

{
  "complianceControlScopeItems": [
    {
      "complianceControlId": "18Q5g00000F3G4HIJEAW",
      "scopeTargetType": "MarketingProgram",
      "isActive": true,
      "defaultReviewerId": "005xx0000000001AAA",
      "marketingHierarchyGroupNodeDefId": "0mD5g000000ABCDEAU",
      "marketingHierarchyGroupDefId": "0mD5g000000ABCDEAU",
      "targetRecordTypeId": "record_type_id"
    },
    {
      "complianceControlId": "18Q5g00000F3G4HIJEAW",
      "scopeTargetType": "Campaign",
      "isActive": true,
      "defaultReviewerId": "005xx0000000001AAA",
      "targetRecordTypeId": "record_type_id"
    },
    {
      "complianceControlId": "18Q5g00000F3G4HIJEdedeAW",
      "scopeTargetType": "Tactic",
      "isActive": true,
      "defaultReviewerId": "005xx0000000001AAA",
      "targetRecordTypeId": "record_type_id"
    }
  ]
}
```

### POST Publish Marketing Tactic Template

`POST /connect/marketing-planning-operations/tactics/templates`

Operation ID: `publishTacticTemplate`. Tags: Marketing Tactics Resources.

Create and publish a marketing tactic template based on an existing marketing tactic in Marketing Operations. The API clones data from the source `MarketingTactic` record, optionally overrides the template name and description, and links the template to existing managed content items through `ManagedContentLink2`.

Create and publish a marketing tactic template based on an existing marketing tactic in Marketing Operations. The API clones data from the source `MarketingTactic` record, optionally overrides the template name and description, and links the template to existing managed content items through `ManagedContentLink2`.

#### Request body

Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_input_TacticTemplateInput`.

_Example: minimal_ Minimal

```
{
  "tacticId": "1mGxx0000000001AAA"
}
```

_Example: with\_details\_override_ With details override

```
{
  "tacticId": "1mGxx0000000001AAA",
  "tacticDetails": {
    "name": "Product Announcement Email Template",
    "description": "Email template for announcing new product features"
  }
}
```

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_TacticTemplateOutput`.
    
    _Example: published\_template_ Published template
    
    ```
    {
      "tacticTemplateId": "1mHxx0000000001AAA",
      "name": "Product Announcement Email Template",
      "message": "Successfully published Marketing Tactic Template."
    }
    ```
    

#### Code samples

_Example: Minimal · HTTP_

```
POST /services/data/v68.0/connect/marketing-planning-operations/tactics/templates
Content-Type: application/json

{
  "tacticId": "1mGxx0000000001AAA"
}
```

_Example: With Details Override · HTTP_

```
POST /services/data/v68.0/connect/marketing-planning-operations/tactics/templates
Content-Type: application/json

{
  "tacticId": "1mGxx0000000001AAA",
  "tacticDetails": {
    "name": "Product Announcement Email Template",
    "description": "Email template for announcing new product features"
  }
}
```

### GET Get Marketing Goal Configuration

`GET /connect/marketing-goals/{goalId}`

Operation ID: `getMarketingGoal`. Tags: Marketing Goals Resources.

Retrieves configuration details for a marketing goal, including its semantic metric definition and related semantic model information.

Retrieves configuration details for a marketing goal, including its semantic metric definition and related semantic model information.

#### Parameters

*   `goalId` (path, string, required) The ID of the marketing goal. Provide a 15- or 18-character Salesforce record ID.

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `sfdc_mktplanningops_connect_api_output_MarketingGoal`.
    

## Schemas

### sfdc\_mktplanningops\_connect\_api\_output\_EligibleComplianceControls

Output representation for eligible compliance controls.

*   `controls` (_array of sfdc\_mktplanningops\_connect\_api\_output\_EligibleComplianceControl_, required) A list of compliance controls that are eligible for review.
*   `name` (_string_) The compliance control name used to filter results. Returned when a search was performed.
*   `nextPageToken` (_string_) Token for retrieving the next page of results. Returned only when more results are available.
*   `totalCount` (_integer_) The total number of eligible compliance controls matching the current filter. Returned only on the first request when `pageToken` is omitted. Subsequent pages don’t include this field.

### sfdc\_mktplanningops\_connect\_api\_input\_TacticContentUnlinkInput

Input representation for unlinking managed content items with a marketing tactic or marketing tactic template.

*   `entityId` (_string_, required) The ID of the marketing tactic or marketing tactic template to unlink content items from.
*   `linkedContentIds` (_array of string_, required) The IDs of the managed content items to unlink from the marketing tactic or marketing tactic template.

### sfdc\_mktplanningops\_connect\_api\_output\_TacticContentActionOutput

Output representation for a marketing tactic content link or unlink operation.

*   `count` (_integer_) The number of managed content items linked or unlinked.
*   `errorCode` (_string_) The error code returned when the link or unlink operation fails.
*   `message` (_string_, required) The description of the link or unlink operation result.
*   `sourceEntity` (_string_, required) The type of source record: `MarketingTactic` or `MarketingTacticTemplate`.
*   `sourceEntityId` (_string_, required) The ID of the marketing tactic or marketing tactic template associated with the content items.
*   `success` (_boolean_, required) Indicates whether the content items were successfully linked or unlinked (`true`) or not (`false`).

### sfdc\_mktplanningops\_connect\_api\_output\_ContentItemsCollectionOutput

Output representation containing CMS content items linked to a marketing tactic or marketing tactic template, along with the total count.

*   `contents` (_array of sfdc\_mktplanningops\_connect\_api\_output\_ContentItemOutput_, required) The list of content items linked to the marketing tactic or marketing tactic template.
*   `totalSize` (_integer_, required) The number of content items retrieved for the marketing tactic or marketing tactic template.

### sfdc\_mktplanningops\_connect\_api\_output\_MarketingGoalValue

The actual value computed from the marketing goal’s associated semantic metric definition.

*   `errorMessage` (_string_) The description of the error that prevented retrieval of the marketing goal’s actual value.
*   `isFinancialGoal` (_boolean_) Indicates whether the actual value is financial (`true`) or not (`false`).
*   `value` (_number (double)_) The actual value retrieved from the marketing goal’s associated semantic metric definition. The upstream field is named `value`.

### sfdc\_mktplanningops\_connect\_api\_output\_ComplianceStatus

The overall compliance status for the specified marketing initiative.

*   `status` (_string_, required) The compliance status of the target record. Possible values are `Compliant`, `NotCompliant`, and `NotStarted`.

### sfdc\_mktplanningops\_connect\_api\_input\_MarketingGoalInput

Input representation for updating the semantic source of a marketing goal.

*   `goalId` (_string_, nullable) The ID of the marketing goal to update.
*   `operationType` (_string_) The type of operation to perform. The upstream v68 API supports `update`; `create` is reserved for a future version.
*   `semanticDefinitionId` (_string_, nullable) The ID of the semantic definition or semantic metric definition that provides the marketing goal’s actual value. A semantic definition ID is automatically resolved to its related semantic metric definition. To unlink the semantic metric definition, set this field to `null`.

### sfdc\_mktplanningops\_connect\_api\_output\_MarketingGoalSaveResult

Result of updating a marketing goal.

*   `errorMessage` (_string_) The description of the error when `isSuccess` is `false`.
*   `isSuccess` (_boolean_) Indicates whether the marketing goal was successfully updated (`true`) or not (`false`).

### sfdc\_mktplanningops\_connect\_api\_output\_AvailableComplianceControls

The list of compliance controls available to set as mandatory for the specified target.

*   `controls` (_array of sfdc\_mktplanningops\_connect\_api\_output\_EligibleComplianceControl_, required) A list of compliance controls available to set as mandatory for the specified target.
*   `name` (_string_) The compliance control name used to filter results. Returned when a search was performed.
*   `nextPageToken` (_string_) Token for retrieving the next page of results. Returned only when more results are available.
*   `totalCount` (_integer_) The total number of available compliance controls matching the current filter. Returned only on the first request when `pageToken` is omitted. Subsequent pages don’t include this field.

### sfdc\_mktplanningops\_connect\_api\_input\_TacticContentLinkInput

Input representation for linking managed content items with a marketing tactic or marketing tactic template.

*   `entityId` (_string_, required) The ID of the marketing tactic or marketing tactic template to link content items with.
*   `linkedContentIds` (_array of string_, required) The IDs of the managed content items to link with the marketing tactic or marketing tactic template.

### sfdc\_mktplanningops\_connect\_api\_output\_PlanOnPageDataOutput

Plan-on-a-Page hierarchy or detail data.

*   `childrenHasMore` (_boolean_) Indicates whether the root has more direct children than the response includes.
*   `childrenNextCursor` (_string_) Cursor for retrieving the next page of direct child records.
*   `details` (_sfdc\_mktplanningops\_connect\_api\_output\_PlanOnPageDetailOutput_) The detail view for the specified record. Returned only in `DETAIL` mode.
*   `hierarchy` (_array of sfdc\_mktplanningops\_connect\_api\_output\_PlanOnPageRecordOutput_) The hierarchy tree for the specified program, from root ancestors to descendants.
*   `tiers` (_array of sfdc\_mktplanningops\_connect\_api\_output\_PlanOnPageTierOutput_) A list of unique tier values found across the programs in the hierarchy. Not returned in `DETAIL` mode.

### sfdc\_mktplanningops\_connect\_api\_input\_ReviewsInput

Input representation containing the reviews to create for a marketing initiative.

*   `reviewTargetId` (_string_, required) The ID of the campaign, marketing program, marketing tactic, or marketing tactic template to review.
*   `reviews` (_array of sfdc\_mktplanningops\_connect\_api\_input\_ReviewItemInput_, required) A list of reviews to create for the marketing initiative.

### sfdc\_mktplanningops\_connect\_api\_output\_Reviews

Result of creating review records.

*   `errorMessage` (_string_) Description of the error when `isSuccess` is `false`.
*   `isSuccess` (_boolean_, required) Indicates whether all reviews were successfully created (`true`) or the operation failed (`false`).
*   `reviewIds` (_array of string_) The IDs of the review records created.

### sfdc\_mktplanningops\_connect\_api\_input\_ReviewExecutionsInput

Input representation for creating review executions for a marketing initiative.

*   `reviewTargetId` (_string_, required) The ID of the marketing initiative to create review executions for.

### sfdc\_mktplanningops\_connect\_api\_output\_ReviewExecutions

Result of creating review executions.

*   `errorCode` (_string_) The error code returned when review execution creation fails.
*   `isSuccess` (_boolean_, required) Indicates whether all review executions were successfully created (`true`) or the operation failed (`false`).
*   `message` (_string_) The description of the review execution creation result.

### sfdc\_mktplanningops\_connect\_api\_input\_TacticFromTemplateInput

Input representation for creating a marketing tactic from a template.

**Note:** Existing `ManagedContentLink2` records for the template are used to link content to the new tactic.

*   `tacticParentId` (_string_) The ID of the parent record to associate with the marketing tactic. If omitted, the marketing tactic isn’t associated with a parent record.
*   `tacticTemplateId` (_string_, required) The ID of the marketing tactic template from which to create the marketing tactic.

### sfdc\_mktplanningops\_connect\_api\_output\_TacticFromTemplate

Output representation for the tactic created from a template.

*   `isSuccess` (_boolean_, required) Indicates whether the marketing tactic was successfully created (`true`) or not (`false`).
*   `message` (_string_, required) The result of creating the marketing tactic from a template.
*   `name` (_string_, required) The name of the marketing tactic.
*   `tacticId` (_string_, required) The ID of the marketing tactic.

### sfdc\_mktplanningops\_connect\_api\_input\_ComplianceControlScopeInput

Input representation for creating compliance control scope records.

*   `complianceControlScopeItems` (_array of sfdc\_mktplanningops\_connect\_api\_input\_ComplianceControlScopeItemInput_, required) A list of mappings to create, each linking a mandatory compliance control to the business records it applies to.

### sfdc\_mktplanningops\_connect\_api\_output\_ComplianceControlScope

Result of creating compliance control scope records.

*   `complianceControlScopeIds` (_array of string_) The IDs of the compliance control scope records created.
*   `errorMessage` (_string_) The description of the error when `isSuccess` is `false`.
*   `isSuccess` (_boolean_, required) Indicates whether the compliance control scope records were successfully created (`true`) or not (`false`).

### sfdc\_mktplanningops\_connect\_api\_input\_TacticTemplateInput

Input representation for publishing a marketing tactic template.

*   `tacticDetails` (_sfdc\_mktplanningops\_connect\_api\_input\_TacticDetailsInput_) Optional details to override the template name and description. If omitted, values from the source marketing tactic are used.
*   `tacticId` (_string_, required) The ID of the marketing tactic used to create the marketing tactic template. Provide a valid 18-character Salesforce record ID.

### sfdc\_mktplanningops\_connect\_api\_output\_TacticTemplateOutput

Output representation for the tactic template publish response.

*   `message` (_string_, required) Message that indicates whether the tactic template was created.
*   `name` (_string_, required) Name of the marketing tactic template.
*   `tacticTemplateId` (_string_, required) The ID of the marketing tactic template.

### sfdc\_mktplanningops\_connect\_api\_output\_MarketingGoal

Configuration details for a marketing goal.

*   `errorMessage` (_string_) The description of the error when `isSuccess` is `false`.
*   `isSuccess` (_boolean_) Indicates whether the marketing goal details were successfully retrieved (`true`) or not (`false`).
*   `semanticDefinitionId` (_string_) The ID of the semantic definition that is the parent of the semantic metric definition.
*   `semanticMetricDefinitionId` (_string_) The ID of the semantic metric definition linked to the marketing goal.
*   `semanticModelId` (_string_) The ID of the semantic model that contains the semantic definition.

### sfdc\_mktplanningops\_connect\_api\_output\_EligibleComplianceControl

Output representation of a single eligible compliance control.

*   `activeVersion` (_sfdc\_mktplanningops\_connect\_api\_output\_ActiveComplianceControlVersion_) The most recent active version of the compliance control.
*   `apiName` (_string_, required) The unique developer name of the compliance control.
*   `functionalType` (_string_) The functional type of the control.
*   `id` (_string_, required) The ID of the compliance control.
*   `isValidationControl` (_boolean_, required) Indicates whether the control is a validation control (`true`) or not (`false`).
*   `name` (_string_, required) The name of the compliance control.

### sfdc\_mktplanningops\_connect\_api\_output\_ContentItemOutput

Output representation of a single CMS content item linked to a marketing tactic or marketing tactic template.

*   `contentName` (_string_) The name of the managed content item.
*   `contentType` (_string_, required) Specifies the type of managed content.
*   `lastModifiedDate` (_string_, required) The date and time when the managed content was last modified.
*   `managedContentId` (_string_, required) The ID of the managed content associated with the content item.
*   `relationshipType` (_string_, required) The relationship type between the managed content and the associated content item. Possible values are `Dependency` and `Link`.
*   `status` (_string_, required) The current status of the managed content. Possible values are `Draft`, `Published`, and `Revised`.
*   `version` (_string_, required) The latest version number of the managed content.

### sfdc\_mktplanningops\_connect\_api\_output\_PlanOnPageDetailOutput

The detail view for one record.

*   `component` (_string_) The API name of a custom component for the detail view.
*   `fields` (_array of sfdc\_mktplanningops\_connect\_api\_output\_PlanOnPageDetailFieldOutput_) A list of fields for the record. The upstream v68 response can also include a custom `component`.
*   `recordId` (_string_) The ID of the record.

### sfdc\_mktplanningops\_connect\_api\_output\_PlanOnPageRecordOutput

A single item in the Plan-on-a-Page hierarchy.

*   `childNodes` (_array of sfdc\_mktplanningops\_connect\_api\_output\_PlanOnPageRecordOutput_) A list of child items in the hierarchy.
*   `endDate` (_string_) The end date of the item.
*   `hasMoreChildNodes` (_boolean_) Indicates whether the item has more children than the response includes.
*   `id` (_string_) The record ID. Use `objectApiName` to determine which object the record belongs to.
*   `label` (_string_) The display name of the item.
*   `objectApiName` (_string_) The object API name for this hierarchy item. For example, `MarketingProgram`, `MarketingGoal`, or `Campaign`.
*   `parentId` (_string_) The ID of the parent item in the hierarchy.
*   `startDate` (_string_) The start date of the item.
*   `tier` (_string_) The tier assigned to this item in the hierarchy.

### sfdc\_mktplanningops\_connect\_api\_output\_PlanOnPageTierOutput

A unique tier value in the planning hierarchy.

*   `objectApiName` (_string_) The API name of the object associated with this tier.
*   `value` (_string_) The tier value. For example, `Tier 1`, `Goal`, or `Email`.

### sfdc\_mktplanningops\_connect\_api\_input\_ReviewItemInput

Input for one standing review obligation.

**Note:** These input field names match the corresponding fields on the `Review` entity.

*   `defaultReviewerId` (_string_, required) The ID of the user or user group responsible for conducting review executions.
*   `instructions` (_string_) Standing instructions for reviewers. These instructions apply to every review execution created from this review.
*   `reviewContextId` (_string_) The ID of the compliance control that provides the regulatory or contractual standard for this review.

### sfdc\_mktplanningops\_connect\_api\_input\_ComplianceControlScopeItemInput

One mandatory compliance control mapping.

*   `complianceControlId` (_string_, required) The ID of the mandatory compliance control that applies to the specified target.
*   `defaultReviewerId` (_string_, required) The ID of the user or group assigned as the default reviewer for the compliance control scope.
*   `isActive` (_boolean_, required) Indicates whether the compliance control scope is active (`true`) or inactive (`false`).
*   `marketingHierarchyGroupDefId` (_string_) The ID of the marketing hierarchy group definition that contains the marketing hierarchy group node definition. Required when `scopeTargetType` is `MarketingProgram`.
*   `marketingHierarchyGroupNodeDefId` (_string_) The ID of the marketing hierarchy group node definition that the compliance control applies to. Required when `scopeTargetType` is `MarketingProgram`.
*   `scopeTargetType` (_sfdc\_mktplanningops\_connect\_api\_enums\_ScopeTargetReferenceEnum_, required) The type of business record to which the compliance control applies. The upstream v68 values are `Campaign`, `MarketingProgram`, and `Tactic`.
*   `targetRecordTypeId` (_string_) The ID of the record type that further limits which records of the specified target type the compliance control applies to.

### sfdc\_mktplanningops\_connect\_api\_input\_TacticDetailsInput

Optional overrides for the marketing tactic template.

**Note:** Fields `type`, `status`, and `externalSystemIdentifier` are always copied from the source `MarketingTactic` record and cannot be overridden.

*   `description` (_string_) Description of the marketing tactic template. Maximum length is 32,000 characters. If omitted, the API uses the description from the source `MarketingTactic` record.
*   `name` (_string_) Name of the marketing tactic template. Maximum length is 255 characters. If omitted, the API uses the name from the source `MarketingTactic` record.

### sfdc\_mktplanningops\_connect\_api\_output\_ActiveComplianceControlVersion

Output representation of a compliance control version.

*   `apiName` (_string_, required) The unique developer name of the compliance control version.
*   `description` (_string_) The description of the compliance control version.
*   `id` (_string_, required) The ID of the compliance control version.
*   `name` (_string_, required) The name of the compliance control version.

### sfdc\_mktplanningops\_connect\_api\_output\_PlanOnPageDetailFieldOutput

A detail field or a grouped section of fields.

*   `apiName` (_string_) The API name of the field. Returns `null` for fields that don’t support inline editing.
*   `fields` (_array of sfdc\_mktplanningops\_connect\_api\_output\_PlanOnPageDetailFieldOutput_) A list of fields in the grouped section. Returned only when `type` is `additionalFields`.
*   `isEditable` (_boolean_) Indicates whether the field supports inline editing (`true`) or not (`false`).
*   `label` (_string_) The display label for the field.
*   `type` (_string_) The field type. When set to `additionalFields`, this entry is a grouped section containing nested fields. Returns `null` for regular fields.
*   `value` (_string_) The field value.

### sfdc\_mktplanningops\_connect\_api\_enums\_ScopeTargetReferenceEnum

The business record type that a compliance control scope applies to.

Type: `string`.

Allowed values: `Campaign`, `MarketingProgram`, `Tactic`.