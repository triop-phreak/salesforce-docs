---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d6e8873f802d44e91e4d040c433e528033b3682666ef5baa6936b27cfc8feb4
title: Use the DocuSign Envelope Action to Email Documents for Signature (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_using_the_docusign_envelope_action_to_email_documents_for_signature.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_using_the_docusign_envelope_action_to_email_documents_for_signature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e125d94cedfca489365bb66815b58a0ef03946077d7352ec0ea917dc064b9d4e
description: For the managed package runtime, after you prepare the DocuSign template and map the fields from the Omniscript to the template using an Omnistudio Data Mapper Transform, you can create a DocuSign Envelope Action in the Omniscript. When the action runs, a DocuSign Envelope containing the prefilled document is emailed to one or more recipients for signing or reviewing.
products:
  - Omnistudio
release: "264"
---
# Use the DocuSign Envelope Action to Email Documents for Signature (Managed Package)

For the managed package runtime, after you prepare the DocuSign template and map the fields from the Omniscript to the template using an Omnistudio Data Mapper Transform, you can create a DocuSign Envelope Action in the Omniscript. When the action runs, a DocuSign Envelope containing the prefilled document is emailed to one or more recipients for signing or reviewing.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before you begin:

- [Prepare DocuSign Documents (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_preparing_docusign_documents.htm&release=264.0.0&type=5 "For the managed package runtime, configure DocuSign documents for use with Omniscript.")
- [Configure a Salesforce Org for DocuSign Integration (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_omniscript_for_docusign_vlocity.htm&release=264.0.0&type=5 "For the managed package runtime, enable Omnistudio to use DocuSign templates by configuring authentication providers, named credentials, and Omni Interaction Configurations. You can also enable sending or signing DocuSign documents on behalf of other users.")
- [Prepare a DocuSign Template and Omnistudio Data Mapper Transform for Omniscript Use (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_preparing_a_docusign_template_for_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, prepare DocuSign templates to receive data from Omniscripts or Integration Procedures. Retrieve those templates in Omnistudio. Then map Omniscript data to a template using a Data Mapper Transform.")

To create a DocuSign Envelope Action:

1. From the Omniscript Designer Build tab, drag a **DocuSign Envelope Action** element from the Actions section onto the canvas. To run the action automatically, place it between steps. To run the action when the user clicks a button, place it within a step.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Edit Block doesn't support the DocuSign Envelope action.
2. In the DocuSign Envelope Action properties, click **Add Template**. The Add Template window opens.
3. Select your DocuSign **Template**.
4. In the **DR Interface** field, enter the name of the Data Mapper Transform.
5. Enter a **Signer Name** and **Signer Email**.
    
    The Signer Name and Signer Email fields support merge fields. For example `%FirstName% %LastName%` merges the contents of the **FirstName** and **LastName** fields into the **Signer Name** field during runtime.
6. Select a template **Role**. Roles are defined in the DocuSign template.
7. If you have more than one recipient, you can override the routing order set in the template by entering a new order in the **Routing Order** field. Leave the field blank to use the default routing order.
8. Click **Save**. The Add Template window closes.
9. Add an **Email Subject** and **Email Body** that recipients receive along with the envelope.