---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35a41e1ec7b573fa527c03fc5ed05a7c1b55dcb1c14c0ea6255fedda6261c215
title: Enable Confirmation Prompts on Angular Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enabling_confirmation_prompts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enabling_confirmation_prompts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e532da49a10a6a689f0088a5ff615ac1bd1e4e94bfdd9e21a129ad579e7c51f9
description: For the managed package runtime, enable confirmation prompts for the Angular Omniscript actions on this page. By default, these actions don’t prompt the user to confirm before they’re executed.
products:
  - Omnistudio
release: "264"
---
# Enable Confirmation Prompts on Angular Omniscripts (Managed Package)

For the managed package runtime, enable confirmation prompts for the Angular Omniscript actions on this page. By default, these actions don’t prompt the user to confirm before they’re executed.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- Calculation
- Omnistudio Data Mapper Extract
- Data Mapper Post
- Data Mapper Transform
- DocuSign Envelope
- DocuSign Signature
- Done
- Email
- Integration Procedure
- Matrix
- PDF
- Post to Object
- Remote Action
- Rest Action
- Review
- Set Errors
- Set Values

To enable confirmation prompting for one of these elements in an Angular Omniscript:

1. In the Omniscript Designer, select the element in the **Structure** pane. Its properties display in the **Properties** pane.
2. Click **Edit as JSON**. The JSON definition for the element properties is displayed.
3. Add these key/value entries to the top level of the JSON:
    
    `{ ..., "confirm": "true", "remoteConfirmMsg": "Text of the confirmation prompt", "subLabel": "Text displayed on the Submit button" , "cancelLabel": "Text displayed on the Cancel button", ... }`
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Unlike the actions listed above, the Delete action properties pane includes settings for confirmation prompting.

What’s next: For multi-language Angular Omniscripts, create Salesforce custom labels for the confirmation message, Submit button text, and Cancel button text. In the properties JSON, specify the names of the custom labels rather than the literal text to be displayed.