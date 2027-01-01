---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6308351caf4e3f1576b30680d557391fb51a75883063e1c674938be3363eb3ed
title: Use the DocuSign Signature Action to Sign Documents From Within an Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_using_the_docusign_signature_action_to_sign_documents_from_within_an_omniscript_23890.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_using_the_docusign_signature_action_to_sign_documents_from_within_an_omniscript_23890.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d22ade0929a8420ba32774b0b2c378fd9b514c4dd2e771d41e7493e6fef33db
description: Users can sign a document from an Omniscript and download the signed document for their records. After you prepare the DocuSign template and map the fields from the Omniscript to the template using an Omnistudio Data Mapper Transform, you can create a DocuSign Signature Action in the Omniscript. When the action runs, a DocuSign window opens containing the prefilled document. The user must sign or decline to sign the document before continuing the Omniscript.
products:
  - Omnistudio
release: "264"
---
# Use the DocuSign Signature Action to Sign Documents From Within an Omniscript

Users can sign a document from an Omniscript and download the signed document for their records. After you prepare the DocuSign template and map the fields from the Omniscript to the template using an Omnistudio Data Mapper Transform, you can create a DocuSign Signature Action in the Omniscript. When the action runs, a DocuSign window opens containing the prefilled document. The user must sign or decline to sign the document before continuing the Omniscript.

Before you begin:

- [Prepare DocuSign Documents to Use with Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_preparing_docusign_documents_23798.htm&release=264.0.0&type=5 "Configure DocuSign documents for use with Omniscripts.")
- [Configure a Salesforce Org for DocuSign Integration](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_authprovider_for_docusign_23538.htm&release=264.0.0&type=5 "Enable Omnistudio to use DocuSign templates by configuring authentication providers, named credentials, and Omni Interaction Configurations. You can also enable sending or signing DocuSign documents on behalf of other users.")
- [Prepare a DocuSign Template and Omnistudio Data Mapper Transform for Omniscript Use](https://help.salesforce.com/s/articleView?id=xcloud.os_preparing_a_docusign_template_for_omniscript_23789.htm&release=264.0.0&type=5 "Prepare DocuSign templates to receive data from Omniscripts or Integration Procedures. Retrieve those templates in Omnistudio. Then map Omniscript data to a template using a Data Mapper Transform.")

1. From the Omniscript elements panel, drag a **DocuSign Signature** action element to a Step or block element, where it renders as a button.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    Edit Block doesn't support the DocuSign Signature action.
2. In the DocuSign Signature Action properties, click **Add Template**. The Edit Template window opens.
3. Select your DocuSign **Template**.
4. Select a template role.
    
    Roles are defined in the DocuSign template.
5. Enter the name of the Data Mapper Transform.
    
    If the Data Mapper doesn't exist, create a Data Mapper Transform.
6. Click **Save**.
7. Enter a **Signer Name** and **Signer Email**.
    
    The Signer Name and Signer Email fields support merge fields. For example `%FirstName% %LastName%` merges the contents of the **FirstName** and **LastName** fields into the **Signer Name** field during runtime.
8. Add an **Email Subject** that recipients receive after signing.
9. If needed, enter a **DocuSign Return Url** that replaces the DocuSign window after signing is complete.
10. If needed, enter display formats for date and time values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

To use an Omniscript with a DocuSign Signature Action in an Experience Cloud site, add the **OmniScriptLwcDocuSignViewPdf** Visualforce page permission to any profiles using the Omniscript.

When the DocuSign window opens, a node is written to the Omniscript data JSON. Preview the Omniscript to see the response node in the data JSON:

```
"DocuSignElementName": [
  {
    "status": "Declined",
    "envelopeId": "xyz123"
  },
  {
    "status": "Completed",
    "envelopeId": "xyz123"
  }
]
```

A new `status` and `envelopeId` are generated every time the DocuSign window launches. Statuses include `Completed`, `Declined`, and `In Process`.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)

Important

The DocuSign element doesn't return the response data JSON node when it’s added to a Lightning page or Experience Builder site.

If you’re a developer overriding the OmniScriptDocuSignReturnPage in your Omniscript, post the DocuSign Return Page status back to the Omniscript using window.parent.postMessage. For example:

```
window.addEventListener('DOMContentLoaded', function(event){
var domClass = '';
var searchStr = event.currentTarget.location.search;

searchStr = searchStr.substring(searchStr.indexOf('&event='), searchStr.length);
searchStr = searchStr.substring(searchStr.indexOf('=') + 1,searchStr.length);

if(searchStr === 'signing_complete') {
domClass = document.getElementById('signing_complete');
domClass.style.display = 'block';
} else {
domClass = document.getElementById('signing_failed');
domClass.style.display = 'block';
}
_window.parent.postMessage(searchStr, '');_*
});
```