---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d4db4ef1816e6b60762ca9fa4b3fb8662fe8a47e10b6294391a4ce5d28ae395
title: Sample Apex Code for Generating Quotes in Batch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_sample_apex_code_for_generating_quotes_in_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_sample_apex_code_for_generating_quotes_in_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48ce8b979f74dd0a5eaac0b88b0ef16471e3f023f9e5422e11e8831ef052e0af
description: Here is a sample of Apex code that carries out two main functions. First, it creates a record named DocGenerateBatchProcess which is responsible for generating quotes. Second, it creates a list of 100 quote documents and links these documents with the DocGenerateBatchProcess record. To start a batch using Apex, update the Status field to InProgress. This value is case sensitive, and the batch runs automatically after the status is updated.
products:
  - Omnistudio Doc Gen
release: "264"
---
# Sample Apex Code for Generating Quotes in Batch

Here is a sample of Apex code that carries out two main functions. First, it creates a record named DocGenerateBatchProcess which is responsible for generating quotes. Second, it creates a list of 100 quote documents and links these documents with the DocGenerateBatchProcess record. To start a batch using Apex, update the Status field to InProgress. This value is case sensitive, and the batch runs automatically after the status is updated.

**Create a DocGenerateBatchProcess record for generating quotes**

```java
DocGenerationBatchProcess dgbp = new DocGenerationBatchProcess( Description = 'Generate Quotes in Bulk', Category = 'Quotes');
insert dgbp;
```

**Create a list of 100 quote documents and associate them with the DocGenerateBatchProcess record**

```java
DocGenerationBatchProcess dgbp = new DocGenerationBatchProcess( Description = 'Generate Quotes', Category = 'Quotes');
insert dgbp;
List<DocumentGenerationProcess> dgpList = new List<DocumentGenerationProcess>();
String quoteId = '0Q0OG0000000Yoc0AE';
String quoteTemplateContentVersionId = '068OG0000003iy6YAA'; 
String sampleTokenData = '{"SUBSCRIBER_NAME":"Subname","STREET1":"Panathur","CITY":"Blr","STATE":"KA","POSTALCODE":"494001","COUNTRY":"India"}';

for(Integer i=1; i<=1; i++) {
	String docTitle = 'Quotes'  + i;
	DocumentGenerationProcess dgp = new DocumentGenerationProcess (
  		Type = 'GenerateAndConvert', Status = 'InProgress',
		RequestText='{"keepIntermediate":true, "title":"' + docTitle + '","templateContentVersionId":"'+quoteTemplateContentVersionId+'"}',
  		TokenData = sampleTokenData,
  		ReferenceObject = quoteId, 
  		DocGenApiVersionType='Advanced',
  		DocGenerationBatchProcessId = dgbp.Id
	);
	dgpList.add(dgp);
}
insert dgpList;
```

**Parameters**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4783e69">Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4783e72">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e69 ">
              <samp class="parmname">DocGenApiVersionType</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e72 ">
              <p style="margin-bottom:0;">Defines the API version that you want to use for document generation. To support rich text and hyperlink tokens for document generation process records, set the Doc Generation API Version Type setting to Advanced.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e69 ">
              <samp class="parmname">docTitle</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e72 ">
              <p style="margin-bottom:0;">Document title.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e69 ">
              <samp class="parmname">quoteId</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e72 ">
              <p style="margin-bottom:0;">ID of the quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e69 ">
              <samp class="parmname">quoteTemplateContentVersionId</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e72 ">
              <p style="margin-bottom:0;">Document template content version ID.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e69 ">
              <samp class="parmname">ReferenceObject</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e72 ">
              <p style="margin-bottom:0;">Indicates the object that the generated document is attached to. In the sample Apex code, Account ID is the reference object. The generated document is saved in the Notes and Attachments section of the account.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e69 ">
              <samp class="parmname">requestText</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e72 ">
              <ul>
                <li>
                  <p>templateContentVersionId: Content version ID of the document template that you want to use.</p>
                </li>

                <li>
                  <p>title [optional]: Title for the generated document. For example, NewDocDemo.</p>
                </li>

                <li>
                  <p>keepIntermediate: When set to true, the system persists with the generated intermediate Word document and the final PDF document.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e69 ">
              <samp class="parmname">Status</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e72 ">
              <p style="margin-bottom:0;">Status of the document generation batch process request: Canceled, Completed, In Progress, New, or Paused.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e69 ">
              <samp class="parmname">templateContentVersionId</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e72 ">
              <p style="margin-bottom:0;">ID of the document associated with the batch process.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e69 ">
              <samp class="parmname">TokenData</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e72 ">
              <p style="margin-bottom:0;">Stores the JSON key-value pair that's used as an input for server-side document.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e69 ">
              <samp class="parmname">Type</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4783e72 ">
              <p style="margin-bottom:0;">GenerateAndConvert: Generates a Word document and creates a PDF document.</p>
            </td>

          </tr>
        </tbody>
      </table>