---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42872a74254f41a1faac866e7e65c1f8785da7c768f2d356037d19bf284c916d
title: Assessment Task Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-assessment-task-definition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-task-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4af9853a60311704e2dea76a820903fefe41032a963f38b38882e94d125f3d5a
products:
  - Consumer Goods
---
# Assessment Task Definition

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`Name`|Stores the name of the assessment task definition.||
|`Description`|Stores the name of the task or activity that appears to the sales representative, including the issue type text in service request lists.||
|`TaskType`|Separates service request or customer issue templates from asset audit definitions.|Yes|

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AsmtTskDefTmplId`|Links the task definition to its job template so that the system finds its questions.||
|`BusinessFunction`|Limits the job to customers with a matching management type. A blank value applies the job to all customers.||
|`FulfilledThresholdPercent`|Stores the percentage at which an activity counts as fulfilled.||
|`InternalOrganizationUnitId`|Limits definitions to the sales organization of the user.|Yes|
|`IsActive`|Indicates whether the definition is active. The system offers only active definitions to the sales representative.|Yes|
|`IsConcealedMode`|Turns on blind mode for asset audits. In blind mode, the sales representative does not see the expected asset presence or the earlier values.||
|`IsScoreRelevant`|Indicates whether the answers count toward the activity score.||
|`IsStandardTask`|Marks a standard job that applies to all matching customers without an explicit assignment.|Yes|
|`MaximumActivityScore`|Stores the maximum score that the activity can reach.||
|`PartialFulfilledThldPercent`|Stores the percentage at which an activity counts as partially fulfilled.||
|`PromotionId`|Links the task to a promotion.||
|`ReferencedApprovalStatus`|Stores the task statuses that make a service request or issue read-only for the sales representative.||
|`ShouldIncludeAssortments`|Limits the products of the job to the assortment that is listed for the customer.||
|`ShouldIncludeHistPrdct`|Adds the products from earlier visits to the product list of the job.||
|`ShouldIncludePlnPrdct`|Adds the planned or defined products to the product list of the job.||
|`ShouldIncludeSpecAcct`|Applies the job only to specifically assigned customers.||
|`UserRoles`|Stores the user roles that can use the template, for example for service request types.||
|`ValidFrom`|Stores the first date when the definition is valid. The system checks it against the visit date or the current date.|Yes|
|`ValidTo`|Stores the last date when the definition is valid. The system does not offer expired definitions.|Yes|
|`VisitSpecId`|References the Visit Specification that the job belongs to, so that the visit offers the right jobs.|Yes|
