---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 078a75f208ba96e34f9476bcfae86d3e7e57b6df69d17666ad6da0a34eb5b578
title: Use the DocuSign Signature Action to Sign Documents From Within an Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_using_the_docusign_signature_action_to_sign_documents_from_within_an_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_using_the_docusign_signature_action_to_sign_documents_from_within_an_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f7314a883c4fa78886574d9097a741a39f3542554a4a3996b90670243ee4cca
description: For the managed package runtime, after you prepare the DocuSign template and map the fields from the Omniscript to the template using an Omnistudio Data Mapper Transform, you can create a DocuSign Signature Action in the Omniscript. When the action runs, a DocuSign window opens containing the prefilled document. The user must sign or decline to sign the document before continuing the Omniscript.
products:
  - Omnistudio
release: "264"
---
# Use the DocuSign Signature Action to Sign Documents From Within an Omniscript (Managed Package)

For the managed package runtime, after you prepare the DocuSign template and map the fields from the Omniscript to the template using an Omnistudio Data Mapper Transform, you can create a DocuSign Signature Action in the Omniscript. When the action runs, a DocuSign window opens containing the prefilled document. The user must sign or decline to sign the document before continuing the Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before you begin:

- [Prepare DocuSign Documents (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_preparing_docusign_documents.htm&release=264.0.0&type=5 "For the managed package runtime, configure DocuSign documents for use with Omniscript.")
- [Configure a Salesforce Org for DocuSign Integration (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_omniscript_for_docusign_vlocity.htm&release=264.0.0&type=5 "For the managed package runtime, enable Omnistudio to use DocuSign templates by configuring authentication providers, named credentials, and Omni Interaction Configurations. You can also enable sending or signing DocuSign documents on behalf of other users.")
- [Prepare a DocuSign Template and Omnistudio Data Mapper Transform for Omniscript Use (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_preparing_a_docusign_template_for_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, prepare DocuSign templates to receive data from Omniscripts or Integration Procedures. Retrieve those templates in Omnistudio. Then map Omniscript data to a template using a Data Mapper Transform.")

To create a DocuSign Signature Action:

1. From the Omniscript Designer Build tab, drag a **DocuSign Signature Action** element from the Actions section into a Step or block element, where it renders as a button.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Edit Block doesn't support the DocuSign Signature action.
2. In the DocuSign Signature Action properties, click **Add Template**. The Edit Template window opens.
3. Select your DocuSign **Template**.
4. Select a template **Role**. Roles are defined in the DocuSign template.
5. In the **DR Interface** field, enter the name of the Data Mapper Transform.
6. Click **Save**. The Edit Template window closes.
7. Enter a **Signer Name** and **Signer Email**.
    
    The Signer Name and Signer Email fields support merge fields. For example `%FirstName% %LastName%` merges the contents of the **FirstName** and **LastName** fields into the **Signer Name** field during runtime.
8. Add an **Email Subject** and **Email Body** that recipients receive after signing.
9. If needed, enter a **DocuSign Return Url** that replaces the DocuSign window after signing is complete.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

To use an Omniscript with a DocuSign Signature Action in an Experience Cloud site, add the **OmniScriptLwcDocuSignViewPdf** Visualforce page permission to any profiles using the Omniscript.

When the DocuSign window opens, a node is written to the Omniscript data JSON in this format:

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