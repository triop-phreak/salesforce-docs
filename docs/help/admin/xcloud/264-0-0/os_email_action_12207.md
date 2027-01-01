---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3dc1f02d8b942e995891b503d453cf8ee90ceb5e59b2786236492c7613b311e
title: Sending Email from Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_email_action_12207.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_email_action_12207.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dccd6819c4ed168610392ae8bf860bfa306da9342ef7d6e6bbdfb310d4c99a97
description: Use emails to send alerts or notifications as part of a workflow, such as sending a summary of a customer’s changes to their account information or a report of new customer cases to agents. An Omniscript can send an email from a template or a custom message, and you can use data from Salesforce objects or other data sources in the email address or body fields.
products:
  - Omnistudio
release: "264"
---
# Sending Email from Omniscripts

Use emails to send alerts or notifications as part of a workflow, such as sending a summary of a customer’s changes to their account information or a report of new customer cases to agents. An Omniscript can send an email from a template or a custom message, and you can use data from Salesforce objects or other data sources in the email address or body fields.

For email templates, you need an email template and the object ID to send the email to (such as a contact, lead, or user). For more information on the What ID, see the [Salesforce Email API documentation](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_sendemail.htm).

To send a custom email, you can use HTML or plain text for the email body. Also, you can use email addresses or object IDs for the recipient fields with these limits:

- To: 100 addresses
- BCC: 25 addresses
- CC: 25 addresses

For template or custom emails, you can send them from a Salesforce organization-wide email address. For more information, see [Organization-Wide Email Addresses](https://help.salesforce.com/articleView?id=orgwide_email.htm&language=en_US). For attachments, you have access to several sources. If your Omniscript has uploaded or retrieved a file, use the JSON node of a single or list of Salesforce sObject IDs.

- **File Attachments From Omniscript**: The Omniscript JSON node that contains a single or list of Salesforce File sObject IDs.
- **Document Attachments From Omniscript**: The Omniscript JSON node that contains a single or list of Salesforce Document sObject IDs.

You can also attach files in other locations, such as the Salesforce library or an object with a file attached:

- **Content Version ID**: Accepts the ID of a ContentDocument that is sent as an attachment with the Email Action.
- **Document Attachments**: Specifies the Attachment sObjects to add to the email.
- **Attachment List**: Supports attachment IDs merged from Data JSON. For example, %DocGenId%. When the email is sent, the attachment will be added to the email.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)

Important When you embed an Omniscript with an Email action in a Lightning or Experience Cloud page, the response from the action isn't included in the Data JSON. This means that if you add a messaging element after the Email action, it won't accurately show whether the action was successful.

## How do you use data from another source?

Let’s say you have a Data Mapper extract action that gets information from the contract object for a list of email recipients: In the Omnistudio Data Mapper used in the Omniscript, it maps `Contact:Email` to `ContactEmail`, `Contact:FirstName` to `ContactFirstName`, and so on for other fields. In the Email action, add the merge field `%ContactEmail%` in the address fields. Use the merge fields in the custom email body, such as `Hello, %ContactFirstName%`.