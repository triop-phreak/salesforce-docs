---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e6331e384b958fcca024f103185934ed2da86e34595c8a77cf9467e1c0e5497
title: Use the DocuSign Envelope Action to Email Documents for Signature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_using_the_docusign_envelope_action_to_email_documents_for_signature_23924.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_using_the_docusign_envelope_action_to_email_documents_for_signature_23924.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23260212c45950e150d67d7f082e9f3649f2caea4e6bf501c1bfe5bb115b555c
description: Send an email with prefilled documents for signing or reviewing. It can be sent to one or more recipients. After you prepare the DocuSign template and map the fields from the Omniscript to the template using an Omnistudio Data Mapper Transform, you can create a DocuSign Envelope Action in the Omniscript. When the action runs, a DocuSign Envelope containing the prefilled document is emailed to one or more recipients for signing or reviewing.
products:
  - Omnistudio
release: "264"
---
# Use the DocuSign Envelope Action to Email Documents for Signature

Send an email with prefilled documents for signing or reviewing. It can be sent to one or more recipients. After you prepare the DocuSign template and map the fields from the Omniscript to the template using an Omnistudio Data Mapper Transform, you can create a DocuSign Envelope Action in the Omniscript. When the action runs, a DocuSign Envelope containing the prefilled document is emailed to one or more recipients for signing or reviewing.

Before you begin:

- [Prepare DocuSign Documents to Use with Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_preparing_docusign_documents_23798.htm&release=264.0.0&type=5 "Configure DocuSign documents for use with Omniscripts.")
- [Configure a Salesforce Org for DocuSign Integration](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_authprovider_for_docusign_23538.htm&release=264.0.0&type=5 "Enable Omnistudio to use DocuSign templates by configuring authentication providers, named credentials, and Omni Interaction Configurations. You can also enable sending or signing DocuSign documents on behalf of other users.")
- [Prepare a DocuSign Template and Omnistudio Data Mapper Transform for Omniscript Use](https://help.salesforce.com/s/articleView?id=xcloud.os_preparing_a_docusign_template_for_omniscript_23789.htm&release=264.0.0&type=5 "Prepare DocuSign templates to receive data from Omniscripts or Integration Procedures. Retrieve those templates in Omnistudio. Then map Omniscript data to a template using a Data Mapper Transform.")

To create a DocuSign Envelope Action:

1. From the Omniscript Designer Build tab, drag a **DocuSign Envelope Action** element from the Actions section onto the canvas. To run the action automatically, place it between steps. To run the action when the user clicks a button, place it within a step.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    Edit Block doesn't support the DocuSign Envelope action.
2. In the DocuSign Envelope Action properties, click **Add Template**.
    
    The Edit Template window opens.
3. Select your DocuSign **Template**.
4. Enter the name of the Data Mapper Transform.
5. Enter a **Signer Name** and **Signer Email**.
    
    The Signer Name and Signer Email fields support merge fields. For example `%FirstName% %LastName%` merges the contents of the **FirstName** and **LastName** fields into the **Signer Name** field during runtime.
6. Select a template role.
    
    Roles are defined in the DocuSign template.
7. If you have more than one recipient, you can override the routing order set in the template by entering a new order in the **Routing Order** field.
    
    Leave the field blank to use the default routing order.
8. Click **Save**.
    
    The Add Template window closes.
9. Add an **Email Subject** and **Email Body** that recipients receive along with the envelope.
10. If needed, enter display formats for date and time values.