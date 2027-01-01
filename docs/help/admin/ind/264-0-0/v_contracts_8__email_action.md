---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fde75a26bb7255b6741f4360aaf9397f66378a9d71824e7751da52573d96ddc1
title: 8. Email action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_8__email_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_8__email_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 392e4365acb669038bbf0d8b21648a4fb746755cfe952a5f1fe5123317f459d1
description: This step emails the recipients.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# 8\. Email action

This step emails the recipients.

## Vlocity Web Templates

The EmailWebTemplate step is executed for Vlocity Web Templates. Before Vlocity executes the step, you must add recipients to the list. After you finish the configuration, when you click the Email button in the preview or Omniscript, Vlocity sends email to the listed recipients.

Vlocity accesses the document generated in the GenerateDocumentWebTemplate step by using the token %docGenAttachmentId%. The values for docGenAttachmentId are assigned in the JSON of the Vlocity template object-document-creation-default with the Event Listener.

```
window.addEventListener('message', function(event) {
 if (event.data && event.data.constructor === Object && event.data.hasOwnProperty('docGenAttachmentId')) {
  window.VlocOmniSI.applyCallResp(event.data);
 }
}, false);
```

## Microsoft DOCX or PPT Templates

The EmailWordPPT step is executed for Microsoft DOCX or PPT Templates. Before Vlocity executes the step, you must add recipients to the list.

Vlocity accesses the document generated in the GenerateDocumentWordPPT step by using the token %docGenContentVersionId%. The value for docGenContentVersionId is assigned in the JSON of the Vlocity template object-document-creation-docx-template with the Event Listener.

```
window.addEventListener('message', function(event) {
 if (event.data && event.data.constructor === Object && event.data.hasOwnProperty('docGenContentVersionId')) {
  window.VlocOmniSI.applyCallResp(event.data);
 }
 if (event.data && event.data.constructor === Object && event.data.hasOwnProperty('GET_BPTREE_RESPONSE')) {
  if (!window.bpTreeResponseSent) {
   var fContentWindow = document.getElementById('obj-doc-creation-docx-os-iframe').contentWindow;
   fContentWindow.postMessage(baseCtrl.prototype.$scope.bpTree.response, '*');
   window.bpTreeResponseSent = true;
  }
 }
}, false);
```