---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d8547af98827141bb06f8744eaf36702b12bf71d8e65da366c4fc6629011a75
title: Resolve a Failed Document Generation Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_resolve_failed_docgen_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_resolve_failed_docgen_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c25f827520875c684f5be7b9f46b231ff5cae425301e37661d1749c5f4bfbb76
description: When your document generation process (DGP) request fails, Salesforce doesn't retry it automatically. Create a new record or clone the failed DocumentGenerationProcess record to generate the document.
products:
  - Salesforce Document Generation
release: "264"
---
# Resolve a Failed Document Generation Request

When your document generation process (DGP) request fails, Salesforce doesn't retry it automatically. Create a new record or clone the failed DocumentGenerationProcess record to generate the document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, and <strong class="uicontrol">Developer</strong> Editions</td></tr></tbody></table>

## Recovery Options

When a DGP request fails, choose the approach that matches your situation:

- Create a new record: If you need to change the input before retrying, use the same source that created the original request such as, a trigger, Integration Procedure, Omniscript, Screen flow, or Apex.
- Clone the failed record: The clone retains input values and is processed as a new request. Use this when you want to repeat the request without changing input.

## Clone a Failed DocumentGenerationProcess Record

The values you must query when you clone depend on how the original request provided its input. Choose the option that matches the failed request. In each sample, replace `<failed_DGP_record_Id>` with the ID of the failed record. Each cloning sample uses `dgpRecord.clone(false, false, false, false)`. For details, see [SObject Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject.htm#unique_1216100707) in the Apex Reference Guide. Salesforce processes the cloned record as a new request.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note If the failed DocumentGenerationProcess record contains fields beyond those shown in these samples, such as TOC, localization support, or other configurations, include those fields in your SELECT query when cloning. Query all fields that were populated in the original record to preserve the original configuration.

  
| Clone Method Parameter | Set to | Reason |
| --- | --- | --- |
| preserveId | false | Generate a new ID instead of overwriting the original |
| isDeepClone | false | Shallow clone is sufficient; DGP records have no child records |
| preserveReadonlyTimestamps | false | Reset CreatedDate and LastModifiedDate to the current time |
| preserveAutonumber | false | Generate a new autonumber instead of copying the original |

## Option 1: Document Template Input

Use this sample if the original request provided a document template.

```
String DGP_Id = '<failed_DGP_record_Id>';

DocumentGenerationProcess dgpRecord = [
    SELECT Id, ReferenceObject, Type, RequestText, DocGenApiVersionType,
           DocumentInputType, DocumentTemplateId, DataRaptorInput,
           DocGenAdditionalInput, DocGenAdditionalInputType
    FROM DocumentGenerationProcess
    WHERE Id = :DGP_Id
];

DocumentGenerationProcess cloned = dgpRecord.clone(false, false, false, false);
insert cloned;
```

## Option 2: Token Data Sent Directly

Use this sample if the original request provided token data directly as a parameter.

```
String DGP_Id = '<failed_DGP_record_Id>';

DocumentGenerationProcess dgpRecord = [
    SELECT Id, ReferenceObject, Type, RequestText, DocGenApiVersionType, TokenData
    FROM DocumentGenerationProcess
    WHERE Id = :DGP_Id
];

DocumentGenerationProcess cloned = dgpRecord.clone(false, false, false, false);
insert cloned;
```

## Option 3: Token Data JSON File

Use this sample if the original request provided a token data JSON file (TokenDataContentDocumentId).

```
String DGP_Id = '<failed_DGP_record_Id>';

DocumentGenerationProcess dgpRecord = [
    SELECT Id, ReferenceObject, Type, RequestText, DocGenApiVersionType,
           TokenDataContentDocumentId
    FROM DocumentGenerationProcess
    WHERE Id = :DGP_Id
];

DocumentGenerationProcess cloned = dgpRecord.clone(false, false, false, false);
insert cloned;
```