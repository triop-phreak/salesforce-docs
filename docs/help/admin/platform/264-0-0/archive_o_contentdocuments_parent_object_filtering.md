---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a29413f0280512908ea20180f6ef5694b859920ff8c68d1f8446a5a0673047c7
title: Archive ContentDocuments by Using Parent Object Filtering Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_contentdocuments_parent_object_filtering.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_contentdocuments_parent_object_filtering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1cf387ffec650e9c3e0858a01b4d32b0b63bb303e8ef288b3c6aef864f4a572
description: Archive ContentDocument records by using filtering criteria based on parent objects in the Archive managed package. For example, you can archive files associated with Opportunities when the opportunity stage is Closed Lost. You can use this business case to archive specific files while retaining essential Opportunity records in the system. This approach identifies duplicate records.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Archive ContentDocuments by Using Parent Object Filtering Criteria

Archive ContentDocument records by using filtering criteria based on parent objects in the Archive managed package. For example, you can archive files associated with Opportunities when the opportunity stage is Closed Lost. You can use this business case to archive specific files while retaining essential Opportunity records in the system. This approach identifies duplicate records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

## Key Concepts

Before you archive, understand the distinction between ContentDocument and ContentVersion—two different objects in Salesforce:

- ContentDocument: Created when a file is uploaded to Salesforce, reflecting the file’s relationship to the parent object.
- ContentVersion: Represents the specific version of a document.

## Querying ContentVersions by Parent Record

To retrieve a list of ContentDocument records linked to an Opportunity:

```
SELECT Id, ContentDocumentId, LinkedEntityId FROM ContentDocumentLink
WHERE LinkedEntityId IN (SELECT Id FROM Opportunity)
```

You can then extract ContentVersion record IDs for the related ContentDocument.

```
SELECT ContentDocumentId, Id FROM ContentVersion
```

## Make Files Visible to the Integration User

The archive job runs as the Archiver Integration User, which archives only the files it can see. Salesforce governs file visibility separately from record access. A file shared only through its link to a record, and not through a shared library, isn't always visible to the Integration User. If the Integration User can't see the file, the ContentVersion subquery returns no rows, and the file isn't archived.

To make hidden files visible so that they're archived, assign the Integration User the Query All Files permission. This permission grants access to all files during archiving. See [Salesforce Authenticated User Permission Requirements for Archive](https://help.salesforce.com/s/articleView?id=platform.archive_o_auth_user_permission_requirements.htm&release=264.0.0&type=5 "Required setup and configuration for an Authenticated User in the Archive managed package."). Then make the files visible in one of these ways.

- Add the Integration User to the relevant library.
- Share the files through ContentDocumentLink.

- **[Configure Lookup Fields and Archiving Criteria](https://help.salesforce.com/s/articleView?id=platform.archive_o_contentdocuments_parent_object_filtering.htm&release=264.0.0&type=5)**  
    Create lookup fields and apply archiving criteria to your Archive ContentDocuments in the Archive managed package.

## Configure Lookup Fields and Archiving Criteria

Create lookup fields and apply archiving criteria to your Archive ContentDocuments in the Archive managed package.

1. Create a lookup field on `ContentVersion`.
    
    You need to create a lookup field on the `ContentVersion` object that references the parent object used for filtering. For example, the field name can be `ContentDocLookupOppty`.
2. Create a formula checkbox field.
    
    Next, create a formula checkbox on the `ContentVersion` object that contains the archiving criteria. For example, the checkbox could be called `OpptyClosedLost` with this formula.
    
    ```
    ISPICKVAL(ContentDocLookupOppty__r.StageName ,'Closed Lost')
    ```
3. Update lookup field with related records.
    
    Use Salesforce Inspector, Workbench, or another third-party tool to update the lookup field with the correct related records. You can extract the related records with this query.
    
    ```
    SELECT Id, ContentDocumentId, LinkedEntityId FROM ContentDocumentLink 
    WHERE LinkedEntityId IN (SELECT Id FROM Opportunity)
    ```
    
    `LinkedEntityId`: The ID of the related parent record.
4. Perform data update.
    
    Match the `ContentDocumentId` with the corresponding `LinkedEntityId` and update the lookup field. Use a spreadsheet to help with this data update.
    
    - Copy-paste your `ContentDocumentLink` query results in the first tab, `ContentDocumentLink`. (Only in the highlighted columns.)
    - Copy-paste your `ContentVersion` query results in the second tab, `ContentVersion`. (Only in the highlighted columns.)
    - The third tab, `ContentVersion_For_Upsert`, is your output datasheet for upserting.
        
        You can download this specific sheet as a CSV file and import the records to your org. (Upsert - field mapping must include `Id` and `ContentDocLookupOppty`.)
5. To ensure that the lookup field populates in the future, you must create a flow that forces the field to update going forward.

To create the Archive policy, select ContentDocuments as the object and configure the fields.

Example Query:

```
SELECT Id FROM ContentDocument WHERE Id IN (SELECT ContentDocumentId 
FROM ContentVersion WHERE Formula_checkbox_API_Name = TRUE)
```