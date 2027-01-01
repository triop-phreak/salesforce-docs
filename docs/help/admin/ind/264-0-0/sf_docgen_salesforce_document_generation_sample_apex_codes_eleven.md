---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 519991e2c0bef9e5c1d4daee60d5c7df1d7478d14072f5a5437fd74a6a193605
title: Salesforce Document Generation Sample Apex Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_salesforce_document_generation_sample_apex_codes_eleven.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_salesforce_document_generation_sample_apex_codes_eleven.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eae640118522dab1fa6a52fd436466d0289a107f38979fee73a30db4d1bf3fb
description: These Apex code samples demonstrate how to automate and manage document generation in Salesforce. They cover key tasks like server-side and batch document generation, as well as handling blocked requests by retrying them. Tools like the DocGenRetryBlockedBatch class help developers and admins customize and streamline document-related processes.
products:
  - Salesforce Document Generation
release: "264"
---
# Salesforce Document Generation Sample Apex Codes

These Apex code samples demonstrate how to automate and manage document generation in Salesforce. They cover key tasks like server-side and batch document generation, as well as handling blocked requests by retrying them. Tools like the DocGenRetryBlockedBatch class help developers and admins customize and streamline document-related processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, and <strong class="uicontrol">Developer</strong> Editions</td></tr></tbody></table>

- **[Sample Apex Code for Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_salesforce_document_generation_sample_apex_codes_eleven.htm&release=264.0.0&type=5)**  
    Here's a sample code that demonstrates how to generate documents on the server by inserting a DocumentGenerationProcess record. You can generate a document on the server either by directly passing token data, or by sending document template details and letting Salesforce fetch token data automatically.
- **[Sample Apex Code for Generating Quotes in Batch](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_salesforce_document_generation_sample_apex_codes_eleven.htm&release=264.0.0&type=5)**  
    Here is a sample of Apex code that carries out two main functions. First, it creates a record named DocGenerateBatchProcess which is responsible for generating quotes. Second, it creates a list of 100 quote documents and links these documents with the DocGenerateBatchProcess record. To start a batch using Apex, update the Status field to InProgress. This value is case sensitive, and the batch runs automatically after the status is updated.
- **[Retrieve Blocked Server-Side Document Generation Requests Using Apex Class](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_salesforce_document_generation_sample_apex_codes_eleven.htm&release=264.0.0&type=5)**  
    Retrieve blocked server-side document generation requests for specific timeframes. Blocked requests are reprocessed via new server-side document generation requests.

## Sample Apex Code for Server-Side Document Generation

Here's a sample code that demonstrates how to generate documents on the server by inserting a DocumentGenerationProcess record. You can generate a document on the server either by directly passing token data, or by sending document template details and letting Salesforce fetch token data automatically.

### Directly Pass Token Data

Use this approach to when you want to define and control the token values that Salesforce uses during the document generation request. See [DocumentGenerationProcess](https://developer.salesforce.com/docs/atlas.en-us.clm_developer_guide.meta/clm_developer_guide/sforce_api_objects_documentgenerationprocess.htm?q=document%20generation%20process).

```
DocumentGenerationProcess documentGeneration = new DocumentGenerationProcess();

documentGeneration.Type = 'GenerateAndConvert';

documentGeneration.RequestText = JSON.serialize(new Map<String, Object>{

'keepIntermediate' => true,

'title' => 'Quote Details',

'templateContentVersionId' => '068Ws00000BXC2aIAH'

});

documentGeneration.ReferenceObject = '001Ws00003FrP4dIAF';

documentGeneration.TokenData = JSON.serialize(new Map<String, String>{

‘Name => ’John P’,

});


documentGeneration.DocGenApiVersionType = 'Advanced';

insert documentGeneration;
```

### Send Document Template Details to Fetch Token Data Automatically

Use this approach to automatically resolve token data based on the document template’s configuration. When you use DocumentInputType = DocumentTemplate, Salesforce automatically resolves token data based on the template’s configured data mappings, such as DataRaptor Extracts.

```
DocumentGenerationProcess documentGeneration = new DocumentGenerationProcess();

documentGeneration.Type = 'GenerateAndConvert';

documentGeneration.RequestText = JSON.serialize(new Map<String, Object>{

'keepIntermediate' => true,

'title' => 'Quote Details',

'templateContentVersionId' => '068Ws00000BXC2aIAH'

});

documentGeneration.ReferenceObject = '001Ws00003FrP4dIAF';

documentGeneration.DocumentInputType = 'DocumentTemplate';

documentGeneration.DataRaptorInput = '{"Id":"0017Y00001jt9cVQAQ"}'; // Pass ID Which should be the Input ID to the Extract DataMapper 

documentGeneration.DocGenApiVersionType = 'Advanced';

documentGeneration.DocumentTemplateId = '2dtWs000000KELNIA4';

insert documentGeneration;

```

### Send Token Data Using a JSON File

Use this approach when your token data is stored in a JSON file. Upload the JSON file to Salesforce Files, and then set the TokenDataContentDocumentId field on the DocumentGenerationProcess record to the uploaded JSON file’s ContentDocumentId. During server-side document generation, Salesforce reads the JSON from the file and uses it as token data.

```
DocumentGenerationProcess documentGeneration = new DocumentGenerationProcess();

documentGeneration.Type = 'GenerateAndConvert';

documentGeneration.RequestText = JSON.serialize(new Map<String, Object>{

'keepIntermediate' => true,

'title' => 'Quote Details',

'templateContentVersionId' => '068Ws00000BXC2aIAH'

});

documentGeneration.ReferenceObject = '001Ws00003FrP4dIAF';

 // Uploaded JSON File ContentDocument ID

documentGeneration.TokenDataContentDocumentId  = '069WU00000ImN3BYAV';

documentGeneration.DocGenApiVersionType = 'Advanced';

insert documentGeneration;
```

### Merge Generated PDFs

To combine generated PDFs into a single file, use Apex to generate each PDF, and then start a merge request.

Create a document template in Document Template Designer for each file to merge, and insert a DocumentGenerationProcess record for each template with the relevant object ID, template ID, request text, and token data, as shown in the earlier sections. Capture each PDF's ID from the response field on the record. When all the PDFs are ready, insert a DocumentGenerationProcess record with Type set to MergePDF and the source PDF IDs in PdfDocIdentifiersList, and set ReferenceObject to the record where Salesforce attaches the merged PDF. Alternatively, you can merge any PDFs within Salesforce using the same steps and running the sample apex code below.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_tip.png)

Tip You can merge up to 10 PDFs in one request. For document generation limits, see [Salesforce Document Generation Hourly and Daily Org Limits](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_hourly_and_daily_org_limits_eight.htm&type=5&language=en_US).

```
String requestText = '{"title":"NewDocDemoTestDevConsole"}';
String type = 'MergePDF';
String pdfDocList = '068SG000000IhrKYAS,068SG000000Imm9YAC';
DocumentGenerationProcess request = new DocumentGenerationProcess();
request.Type = type;
request.RequestText = requestText;
request.DocGenApiVersionType = 'Advanced';
request.PdfDocIdentifiersList = pdfDocList;
insert request;
```

## Sample Apex Code for Generating Quotes in Batch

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12194e236">Parameter</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12194e239">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e236 ">
                  <samp class="parmname">DocGenApiVersionType</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e239 ">
                  <p style="margin-bottom:0;">Defines the API version that you want to use for document generation. To support rich text and hyperlink tokens for document generation process records, set the Doc Generation API Version Type setting to Advanced.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e236 ">
                  <samp class="parmname">docTitle</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e239 ">
                  <p style="margin-bottom:0;">Document title.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e236 ">
                  <samp class="parmname">quoteId</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e239 ">
                  <p style="margin-bottom:0;">ID of the quote.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e236 ">
                  <samp class="parmname">quoteTemplateContentVersionId</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e239 ">
                  <p style="margin-bottom:0;">Document template content version ID.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e236 ">
                  <samp class="parmname">ReferenceObject</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e239 ">
                  <p style="margin-bottom:0;">Indicates the object that the generated document is attached to. In the sample Apex code, Account ID is the reference object. The generated document is saved in the Notes and Attachments section of the account.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e236 ">
                  <samp class="parmname">requestText</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e239 ">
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
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e236 ">
                  <samp class="parmname">Status</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e239 ">
                  <p style="margin-bottom:0;">Status of the document generation batch process request: Canceled, Completed, In Progress, New, or Paused.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e236 ">
                  <samp class="parmname">templateContentVersionId</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e239 ">
                  <p style="margin-bottom:0;">ID of the document associated with the batch process.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e236 ">
                  <samp class="parmname">TokenData</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e239 ">
                  <p style="margin-bottom:0;">Stores the JSON key-value pair that's used as an input for server-side document.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e236 ">
                  <samp class="parmname">Type</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12194e239 ">
                  <p style="margin-bottom:0;">GenerateAndConvert: Generates a Word document and creates a PDF document.</p>
                </td>

              </tr>
            </tbody>
          </table>

## Retrieve Blocked Server-Side Document Generation Requests Using Apex Class

Retrieve blocked server-side document generation requests for specific timeframes. Blocked requests are reprocessed via new server-side document generation requests.

1. **[Sample Code to Retrieve Blocked Requests](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_salesforce_document_generation_sample_apex_codes_eleven.htm&release=264.0.0&type=5)**  
    Modify the sample code to create an Apex class for retrieving blocked server-side document generation requests.
2. **[Create DocGenRetryBlockedBatch Apex Class](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_salesforce_document_generation_sample_apex_codes_eleven.htm&release=264.0.0&type=5)**  
    After creating the code for retrieving blocked requests, create an Apex class in the Developer Console.
3. **[Retrieve and Reprocess Blocked Requests](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_salesforce_document_generation_sample_apex_codes_eleven.htm&release=264.0.0&type=5)**  
    After creating an Apex class, run the code for retrieving blocked requests in the Developer Console. Ensure that the start time and end time are defined in the Sample Code to Retrieve Blocked Requests.

### Sample Code to Retrieve Blocked Requests

Modify the sample code to create an Apex class for retrieving blocked server-side document generation requests.

The required input parameters for the code include:

 
| Parameter | Description |
| --- | --- |
| startTime | Start time of the timeframe to retrieve blocked requests. |
| endTime | End time of the timeframe to retrieve blocked requests. |

**Sample Code**

```java
Global class DocGenRetryBlockedBatch implements Database.Batchable<sObject> {
	private DateTime startTime;
	private DateTime endTime;
	public DocGenRetryBlockedBatch(DateTime startTime, DateTime endTime) {
    	this.startTime = startTime;
 	   this.endTime = endTime;
	}
   
	global Database.QueryLocator start(Database.BatchableContext BC) {
    	DateTime dt = System.Now().addHours(-1);
    	String query = 'SELECT Id, Type ,RequestText, TokenDataContentDocumentId , TokenData from DocumentGenerationProcess where Status =\'Blocked\' and LastModifiedDate >=:startTime and LastModifiedDate <=:endTime';
    	return Database.getQueryLocator(query);
	}


	global void execute(Database.BatchableContext BC, List<DocumentGenerationProcess> blockedList) {
    	List<DocumentGenerationProcess> ls = new List<DocumentGenerationProcess>();
    	for(DocumentGenerationProcess blockedObject:blockedList)
    	{
        	DocumentGenerationProcess myCustomObject = new DocumentGenerationProcess (
            	Type = blockedObject.Type, Status = 'InProgress',
            	RequestText= blockedObject.RequestText,
            	TokenDataContentDocumentId= blockedObject.TokenDataContentDocumentId,
            	TokenData = blockedObject.TokenData
        	);
        	ls.add(myCustomObject);  
    	}
    	insert ls;
	}
   
	global void finish(Database.BatchableContext BC) {
    	// execute any post-processing operations
     }
}
```

### Create DocGenRetryBlockedBatch Apex Class

After creating the code for retrieving blocked requests, create an Apex class in the Developer Console.

1. Click the quick access menu ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/doc_gen_setting_icon.png) and select Developer Console.
2. Select **File** | **New****Apex Class**.
3. For Name, enter the name as DocGenRetryBlockedBatch, and then click **OK**.
4. Enter the code that you created for retrieving blocked requests into the dialog.
    
    For more information, see [Sample Code to Retrieve Blocked Requests](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_salesforce_document_generation_sample_apex_codes_eleven.htm&release=264.0.0&type=5 "Modify the sample code to create an Apex class for retrieving blocked server-side document generation requests.").
5. Save your changes.

### Retrieve and Reprocess Blocked Requests

After creating an Apex class, run the code for retrieving blocked requests in the Developer Console. Ensure that the start time and end time are defined in the Sample Code to Retrieve Blocked Requests.

1. Click the quick access menu ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/doc_gen_setting_icon.png) and select **Developer Console**.
2. From the Debug menu, select **Open Execute Anonymous Window**.
3. In the Enter Apex Code dialog, enter this sample statement:
    
    ```java
    DocGenRetryBlockedBatch dgrb = new DocGenRetryBlockedBatch(
    DateTime.newInstance(2022,10,17), DateTime.now());
    Database.executeBatch(dgrb);
    ```
4. Select the statement you pasted.
5. Click **Execute Highlighted**.
6. Close the Developer Console.