---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e71f87b70e321006527511d19a90463e7147c7623d82ecd6e5a24d048972cb0
title: 7. Generate Document step
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_7__generate_document_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_7__generate_document_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9534830ccadf42189b76cc6c1fc359784856dfea75f3e925bc183ac417a809f6
description: This step generates the document and attaches it to the object.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# 7\. Generate Document step

This step generates the document and attaches it to the object.

## DOCX and PPTX Templates

The GenerateDocumentWordPPT step is associated with the Vlocity Template object-document-creation-docx-template.

Vlocity passes the generation through a VisualForce page "ObjectDocumentCreationDocXTemplate" embedded in an iframe. You can override this template to meet other requirements.

JSON

```
baseCtrl.prototype.setDocXIPScope = function(scp) {
 'use strict';
 var afterSlash = '/' + window.location.href.split('.com/')[1].split('/')[0];
 window.VlocOmniSI = scp;
 if (afterSlash === 'apex') {
  afterSlash = '';
 }
 scp.applyCallResp({
  urlPrefix: window.location.origin + afterSlash
 });

 window.bpTreeResponseSent = false;
 window.addEventListener('message', function(event) {
  if (event.data && event.data.constructor === Object && event.data.hasOwnProperty('docGenContentVersionId')) {
   window.VlocOmniSI.applyCallResp(event.data);
  }
  if (event.data && event.data.constructor === Object && event.data.hasOwnProperty('GET_BPTREE_RESPONSE')) {
   if (!window.bpTreeResponseSent) {
    var fContentWindow = document.getElementById('obj-doc-creation-docx-os-iframe').contentWindow;
    fContentWindow.postMessage({
     'clmDocxBpTreeResponse': baseCtrl.prototype.$scope.bpTree.response
    }, '*');
    window.bpTreeResponseSent = true;
   }
  }
 }, false);
};
```

You download the generated document in Microsoft Word, PPT, or PDF by using the Download Word, Download PPT, or Download PDF button. You can configure the buttons to allow downloads of only certain file types.

To do this, you edit the documentType and set different parameters to control what the user can download. If you don't see the documentType, go to Step 5 and add it. You can use the following parameters:

- All: This is the default parameter. Users can download both Microsoft Word and PDF files.
- Word: Users can download only the Word file.
- PPT: Users can download only the PowerPoint file.
- PDF: Users can download only the PDF file.

The page in the iFrame generates the documents and attaches them to the object. Vlocity always stores the documents generated through DOCX or PPTX templates in Salesforce ContentVersion.

You can find the list of documents generated through this Omniscript in the Notes & Attachments related list. The file type for documents generated with DOCX or PPTX templates is Type = File because the document is stored in Salesforce ContentVersion.

Vlocity executes GenerateDocumentWordPPT step only for Microsoft DOCX or PPTX templates. You can configure it by editing the step filter.

## Vlocity Web Templates

The GenerateDocumentWebTemplate step is associated with the Vlocity Template object-document-creation-default.

Vlocity generates documents through a Visualforce page "ObjectDocumentCreationNew," which is embedded in an iFrame. You can override this template to meet other requirements.

JSON

```
baseCtrl.prototype.setIPScope = function(scp) {
    'use strict';
    var afterSlash = '/' + window.location.href.split('.com/')[1].split('/')[0];
    window.VlocOmniSI = scp;
    if (afterSlash === 'apex') {
        afterSlash = '';
    }
    scp.applyCallResp({
        urlPrefix: window.location.origin + afterSlash
    });

    window.addEventListener('message', function(event) {
        if (event.data && event.data.constructor === Object && event.data.hasOwnProperty('docGenAttachmentId')) {
            window.VlocOmniSI.applyCallResp(event.data);
        }
    }, false);
};
```

You can download the generated document in Microsoft Word, PowerPoint, or PDF by using the Download Word, Download PPT, or Download PDF button. You can configure the buttons to allow downloads of only certain file types.

In the Generic Document Generation Omniscript, choose Generate Document. Generate DocumentWebTemplate. Edit as JSON. Edit the documentType and set different parameters to control what the user can download. If you don't see the documentType, go back to Step 5 and add it. you can use the following parameters:

- All: This is the default parameter. Users can download both Microsoft Word and PDF files.
- Word: Users can download only the Word file.
- PPT: Users can download only the PowerPoint file.
- PDF: Users can download only the PDF file.

Users must click a Generate button (Generate Word or Generate PPT) to start generating documents. Vlocity saves the generated documents on the Notes & Attachments for the object. Go to the list of documents generated by this Omniscript in the Notes & Attachments list. The documents generated for Web Templates have the type of Attachment.

The GenerateDocumentWebTemplate step executes only for Vlocity Web Templates. You can configure it by editing the step filter.