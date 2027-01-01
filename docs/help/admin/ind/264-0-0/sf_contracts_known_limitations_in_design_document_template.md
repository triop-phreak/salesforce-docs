---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ab695e631d8c960b484a02dc2f4c801edfe40237e5301fed75d2b32661be53a
title: Limitations In Design Document Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_known_limitations_in_design_document_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_known_limitations_in_design_document_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06694668c29f4d88f89bca6d0364ab072391d36bc19170990da9c28c5107a04b
description: The Design Document Template designer has a few known limitations.
products:
  - Salesforce Document Generation
release: "264"
---
# Limitations In Design Document Template

The Design Document Template designer has a few known limitations.

- Document generation may fail if the document template contains a large number of unique tokens. The actual limit depends on factors such as token size and data volume. Repeating tokens is supported, even if the total token count exceeds 200. If your template includes many tokens, test it thoroughly to ensure consistent performance.
- Image tokens (IMG\_mytoken) and hyperlink tokens (HYP\_mylinkToken) are displayed as single tokens in the new Omnistudio Data Mapper Transform.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)
    
    Note
    
    **Workaround**
    
    To render the image in a document, manually add tokens for src, height, and width for image tokens, and text and url for hyperlink tokens in the mapping section.
    
    For an image token (IMG\_mytoken), add:
    
    \- IMG\_mytoken:src
    
    \- IMG\_mytoken:height
    
    \- IMG\_mytoken:width
    
    For a hyperlink token (HYP\_mylinkToken), add:
    
    \- HYP\_mylinkToken:text
    
    \- HYP\_mylinkToken:url
- Limitations in Design Document Template List View:
    - Only 20 document templates appear at a time.
    - Automatic scrolling isn't intuitive due to pagination restrictions.
    - Sorting based on fields such as status and last modified date isn't supported.
    - Document templates are listed alphabetically by template name and not by last modified date.

## See Also

[SOAP API Call Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apicalls.htm)

[File Size and Sharing Limits](https://help.salesforce.com/s/articleview?id=experience.collab_files_size_limits.htm&type=5)