---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c74577c09e47b80b5585b813391a5e5230767b563bd07698356e214aa5b5014
title: Intelligent Document Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/industries/intelligent-doc-management-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/intelligent-doc-management-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31d8d69fc09855aa211763513c88f5c503c5993bb4349b2466aa91a62e6cd949
products:
  - Life Sciences
---

# Intelligent Document Management

Use the Intelligent Document Management resources to create or update records in Salesforce objects based on the content document records or received document records.

Currently, a user can use the manual flow from the user interface to create records in the target Salesforce objects. A user can create target records based on the content document records or received document records using:

-   Transform Document—Transform the received document to create a record in the target Salesforce object.
-   Review Document—When the transformed document is used to create the target record, users can review the document for any conflicts, choose to resolve the conflicts, and update the document.

With the Intelligent Document Automation APIs, you can automate the process of getting the mappings between the values of the keys extracted from the content document and the Salesforce object fields, and create a record in the target Salesforce object.

Before using the APIs, perform AWS text extraction from the content document record or received document record by using the POST request on the [OCR Text Extraction](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_extraction_of_content_doc.htm) resource.

## Supported Salesforce Objects

Account, BusinessMilestone, Case, Contact, CareDiagnosis, CareRequest, CareRequestDrug, CareRequestExtension, CareRequestItem, CareProgramEnrollee, Lead, Opportunity, Visit, and custom objects.

## Special Access Rules

To use these resources, you must have the HealthCloud, DocumentChecklist, and AWSTextract1000LimitAddOn licenses.

## Available Resources

|Resource|Description|
|--------|-----------|
|[`/connect/form-reader/contentDocuments​/${contentDocumentId}/record`](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_create_content_documents.htm)|Create records in Salesforce objects using a document based on a content document record.|
|[`/connect/form-reader/contentDocuments​/${contentDocumentId}/record/${targetRecordId}`](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_update_content_documents.htm)|Update an existing record in a Salesforce object using a document based on a content document record.|
|[`/connect/form-reader/receivedDocuments​/${receivedDocumentId}/record`](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_create_received_documents.htm)|Create records in Salesforce objects using a document based on a received document record.|
|[`/connect/form-reader/receivedDocuments​/${receivedDocumentId}/record/${targetRecordId}`](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_update_received_documents.htm)|Update an existing record in a Salesforce object using a document based on a received document record.|
|[`/connect/document-automation/contentDocuments​/${contentDocumentId}/linkedObjects/${linkedObjectId}`](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/resources/intelligent-doc-management/connect-resources-split-documents.md)|Split a document and attach one or more pages from the transformed document to Salesforce records.|

-   **[Split Documents](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/resources/intelligent-doc-management/connect-resources-split-documents.md)**  


    Split a document and attach one or more pages from the transformed document to Salesforce records.


