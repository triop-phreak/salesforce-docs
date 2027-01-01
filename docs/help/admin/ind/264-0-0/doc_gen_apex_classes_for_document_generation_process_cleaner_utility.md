---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b9269033a5b908a9d4d0b2570fbf2c3905eaeffc57bfcf992d4d7e3a7b5d9e2
title: Apex Classes for Document Generation Process Cleaner Utility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_apex_classes_for_document_generation_process_cleaner_utility.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_apex_classes_for_document_generation_process_cleaner_utility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e3f23c177676e5308b1820c4363f418ae9937a7babe0cbb6bf4aae1826aafb0
description: Use the DocumentGenerationProcessCleanerUtility and BatchDeleteHelper Apex classes to create storage space for content document generation in Salesforce. Create these Apex classes using the sample code we've provided. If required, you can modify the statusList and batchSize fields.
products:
  - Omnistudio Doc Gen
release: "264"
---
# Apex Classes for Document Generation Process Cleaner Utility

Use the DocumentGenerationProcessCleanerUtility and BatchDeleteHelper Apex classes to create storage space for content document generation in Salesforce. Create these Apex classes using the sample code we've provided. If required, you can modify the statusList and batchSize fields.

The utility calls these Apex class methods:

- **cleanDocumentGenerationProcessAndContentDocument** deletes all DocumentGenerationProcess records and their associated token data contentDocument within a specified time frame and status. Only records that use the TokenDataContentDocumentID field are considered.
- **cleanContentDocument** deletes all token data contentDocument associated with the DocumentGenerationProcess records within a specified time frame and status. Only records that use the TokenDataContentDocumentID field are considered.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note cleanContentDocument method deletes only the associated contentDocuments. After deletion, the corresponding TokenDataContentDocumentId field value is set to null in DocumentGenerationProcess records.

The Apex class methods require these parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4304e46">Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4304e48">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4304e46 ">Input</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4304e48 ">
              <p>Class-level configurations:</p>
              <ul>
                <li>
                  <p><samp class="parmname">statusList</samp>: Statuses to consider for deletion. For example, [Completed, Inprogress]</p>
                </li>
                <li>
                  <p><samp class="parmname">batchSize</samp>: Batch size for deletion used in BatchDeleteHelper</p>
                  <p>You can have up to 2,000 document generation records in a batch. If the batch has more than 2,000 records, the request is split into batches of 2,000 records each. </p>
                </li>
              </ul>
              <p>Method-level configurations:</p>
              <ul>
                <li>
                  <p><samp class="parmname">dstart</samp>: Beginning of the time frame to delete document generation records.</p>
                </li>
                <li>
                  <p><samp class="parmname">dend</samp>: End of the time frame to delete document generation records.</p>
                </li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4304e46 ">Output</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4304e48 ">
              <ul>
                <li>The batch job <samp class="parmname">jobId</samp></li>
                <li>
                  <p>Count of successfully deleted records</p>
                </li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

**DocumentGenerationProcessCleanerUtility Apex Code**

The Document Generation Process Cleaner Utility permanently deletes records within a specified time frame to create space for content document generation in Salesforce.

Create the following class in your org, and modify it as needed.

```java
public class DocumentGenerationProcessCleanerUtility {

    List<String> statusList = new List<String>{'Success', 'Failure'};               // list of statuses considered for deletion
    Integer batchSize = 2000;                                                       // batch size for deletion used in BatchDeleteHelper, 2000 is max batch size possible

    String query = 'select Id, TokenDataContentDocumentId from DocumentGenerationProcess  WHERE LastModifiedDate >= :dstart and LastModifiedDate <= :dend and  TokenDataContentDocumentId != NULL and status IN :statusList';

    // Given 'dstart','dend' datetime, delete all documentGenerationProcess records that use TokenDataContentDocument field and have LastModifiedDate = ['dstart','dend'], also delete associated contentDocuments
    public  void cleanDocumentGenerationProcessAndContentDocument(Datetime dstart,Datetime dend) {
      System.Debug('Deleting DocumentGenerationProcess records along with used contentDocuments ...');
      ID batchjobid = Database.executeBatch(new BatchDeleteHelper(false,query,dstart,dend, statusList), batchSize);
      System.debug('Started batch job with ID: ' + batchjobid);
    }

    // Given 'dstart','dend' datetime, for all documentGenerationProcess records that use TokenDataContentDocument field and have LastModifiedDate = ['dstart','dend'] delete associated contentDocuments only
    public  void cleanContentDocument(Datetime dstart,Datetime dend) {
       System.Debug('Deleting only contentDocuments associated with DocumentGenerationProcess records ...');
      ID batchjobid = Database.executeBatch(new BatchDeleteHelper(true,query,dstart,dend,statusList), batchSize);
      System.debug('Started batch job with ID: ' + batchjobid);
    }
}
```

**Batch Delete Helper Apex Class**

The BatchDeleteHelper is used internally for a batch class.

Create the following class in your org, and modify it as needed.

```java
public class BatchDeleteHelper implements Database.Batchable<sObject>, Database.Stateful {
String query;
Datetime dstart;
Datetime dend;
List<String> statusList;
Boolean isOnlyContentDocumentDelete;

Integer deletedRecordCount = 0;


public BatchDeleteHelper(Boolean isOnlyContentDocumentDeleteArgument,String queryArgument, Datetime dstartArgument, Datetime dendArgument,List<String> statusListArgument){
query = queryArgument;
dstart = dstartArgument;
dend = dendArgument;
statusList = statusListArgument;
isOnlyContentDocumentDelete = isOnlyContentDocumentDeleteArgument;
}

public Database.QueryLocator start(Database.BatchableContext BC){
System.Debug('Querying data ..');
return Database.getQueryLocator(query);
}


public void execute(Database.BatchableContext BC, List<DocumentGenerationProcess> scope){
Database.DeleteResult[] deleteResultList;
if(isOnlyContentDocumentDelete){
// need to create ContentDocument Object Set for ContentDocumentOnly deletion
Set<ContentDocument>contentDocumentSet = new Set<ContentDocument>();
for(DocumentGenerationProcess documentgenerationprocess:scope){
String contentDocumentId = documentgenerationprocess.TokenDataContentDocumentId;
if(contentDocumentId!=null)
contentDocumentSet.add(new ContentDocument(Id = contentDocumentId));
}
deleteResultList = Database.delete(new List<ContentDocument>(contentDocumentSet), false);
}
Else{
deleteResultList = Database.delete(scope, false);
}
for(Database.DeleteResult deleteResult : deleteResultList) {
if (deleteResult.isSuccess()) {
// System.debug('Successfully deleted record with ID: ' + deleteResult.getId());
deletedRecordCount++;
}
}
}

public void finish(Database.BatchableContext bc){
System.Debug('Total ' + deletedRecordCount + ' records deleted successfully');
}
}
```

To run these utility classes, see [Run the Document Generation Process Cleaner Utility in Developer Console](https://help.salesforce.com/s/articleView?id=ind.doc_gen_run_the_document_generation_process_cleaner_utility_in_developer_console.htm&release=264.0.0&type=5 "Use the Document Generation Process Cleaner Utility to either delete the document generation process records and their associated token data content documents or only the token data content documents.").