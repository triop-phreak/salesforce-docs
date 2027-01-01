---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f9a9bd99a9b572fef3ed859548a19112178068758d5a2a7bffdf0bd128e5d64
title: Sample Apex Code for Server-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_sample_apex_code_for_server_side_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_sample_apex_code_for_server_side_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52c70e97692173d817ab2eb5bc4b0b350928ff936223830572b79d459236b006
description: Here's a sample code that demonstrates how to generate documents on the server by inserting a DocumentGenerationProcess record. You can generate a document on the server either by directly passing token data, or by sending document template details and letting Salesforce fetch token data automatically.
products:
  - Omnistudio Doc Gen
release: "264"
---
# Sample Apex Code for Server-Side Document Generation

Here's a sample code that demonstrates how to generate documents on the server by inserting a DocumentGenerationProcess record. You can generate a document on the server either by directly passing token data, or by sending document template details and letting Salesforce fetch token data automatically.

## Directly Pass Token Data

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

## Send Document Template Details to Fetch Token Data Automatically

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

## Send Token Data Using a JSON File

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

## Merge Generated PDFs

To combine generated PDFs into a single file, use Apex to generate each PDF, and then start a merge request.

Create a document template in Document Template Designer for each file to merge, and insert a DocumentGenerationProcess record for each template with the relevant object ID, template ID, request text, and token data, as shown in the earlier sections. Capture each PDF's ID from the response field on the record. When all the PDFs are ready, insert a DocumentGenerationProcess record with Type set to MergePDF and the source PDF IDs in PdfDocIdentifiersList, and set ReferenceObject to the record where Salesforce attaches the merged PDF. Alternatively, you can merge any PDFs within Salesforce using the same steps and running the sample apex code below.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_tip.png)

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