---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83dfc62f7b43ba9087866b64580b6df9fc32fedcc7a8c49761f10c4befdca1e2
title: Assessment Task Content Document
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-assessment-task-content-document.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-task-content-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10819fd78993dc19c0fc49ce541ce985ce19f50854d5eaddbd89885c00f2e30d
products:
  - Consumer Goods
---
# Assessment Task Content Document

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AssessmentTaskId`|References the task that the picture belongs to, either the visit picture audit or a store-check task.|Yes|
|`ContentDocumentId`|References the uploaded picture file.|Yes|
|`ContentContextId`|References the custom work task that this record is related to.||

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`ContentArea`|Stores the area tag of the picture, for example main aisle. The sales representative can set or change it.||
|`IsCompetitorContent`|Indicates that the picture shows competitor content.||
|`MerchandisingSectCategory`|Stores the intended picture type tag. The sales representative cannot use it currently.||
