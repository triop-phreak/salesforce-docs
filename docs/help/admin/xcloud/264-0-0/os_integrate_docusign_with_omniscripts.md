---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94f62eba02bd188560550d2ddab82b68878383bccf4938dd2239d85647d6a76a
title: Integrate DocuSign with Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_integrate_docusign_with_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_docusign_with_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ce72f364db765e483fad61741505bd24a878cb3574935effd39e38c3c2b6c3c
description: For the managed package runtime, enable users to either sign DocuSign forms in an Omniscript or email a user a copy of the document to sign at their convenience. DocuSign integration requires an active DocuSign account.
products:
  - Omnistudio
release: "264"
---
# Integrate DocuSign with Omniscripts (Managed Package)

For the managed package runtime, enable users to either sign DocuSign forms in an Omniscript or email a user a copy of the document to sign at their convenience. DocuSign integration requires an active DocuSign account.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

For instructions for Omnistudio, see [Configure Omniscript for DocuSign Integration](https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_docusign_with_omniscripts_23535.htm&type=5&language=en_US).

- **[Prepare a DocuSign Account for Integration (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_preparing_a_docusign_account_for_omnistudio_vlocity.htm&release=264.0.0&type=5)**  
    For the managed package runtime, create a developer account in DocuSign and configure it for integration with Omnistudio.
- **[Configure a Salesforce Org for DocuSign Integration (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_omniscript_for_docusign_vlocity.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable Omnistudio to use DocuSign templates by configuring authentication providers, named credentials, and Omni Interaction Configurations. You can also enable sending or signing DocuSign documents on behalf of other users.
- **[Prepare a DocuSign Template and Omnistudio Data Mapper Transform for Omniscript Use (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_preparing_a_docusign_template_for_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, prepare DocuSign templates to receive data from Omniscripts or Integration Procedures. Retrieve those templates in Omnistudio. Then map Omniscript data to a template using a Data Mapper Transform.
- **[Use the DocuSign Signature Action to Sign Documents From Within an Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_using_the_docusign_signature_action_to_sign_documents_from_within_an_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after you prepare the DocuSign template and map the fields from the Omniscript to the template using an Omnistudio Data Mapper Transform, you can create a DocuSign Signature Action in the Omniscript. When the action runs, a DocuSign window opens containing the prefilled document. The user must sign or decline to sign the document before continuing the Omniscript.
- **[Use the DocuSign Envelope Action to Email Documents for Signature (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_using_the_docusign_envelope_action_to_email_documents_for_signature.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after you prepare the DocuSign template and map the fields from the Omniscript to the template using an Omnistudio Data Mapper Transform, you can create a DocuSign Envelope Action in the Omniscript. When the action runs, a DocuSign Envelope containing the prefilled document is emailed to one or more recipients for signing or reviewing.