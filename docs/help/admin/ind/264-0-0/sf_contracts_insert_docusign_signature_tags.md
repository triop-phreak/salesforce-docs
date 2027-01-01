---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f07c6ad4956235523ee9aab3ed314efaf596fc0038bad336c3ec0c8ff9f1831
title: Insert DocuSign Signature Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_insert_docusign_signature_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_insert_docusign_signature_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e11fc9e3f3a11218a635debe9774c4dc8a7a96ec457a313f46efe75df6facb55
description: You must insert the DocuSign signature tags directly into Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) file.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Insert DocuSign Signature Tags

You must insert the DocuSign signature tags directly into Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) file.

You can insert the following DocuSign signature tags into Microsoft Word and Microsoft PowerPoint files:

- Sign Here tags: \\sfSignHere1\\ through \\sfSignHere5\\
- Date Signed tags: \\sfSignDate1\\ through \\sfSignDate5\\
- Initial Here tags: \\sfInitialHere1\\ through \\sfInitialHere5\\

When you send the contract to DocuSign, DocuSign requires that the selected signer places their signature on the Designated Signer tab. For more information about sending contracts for signatures, see [Submit a Contract for e-signature](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_submit_a_contract_for_esignature.htm&release=264.0.0&type=5 "DocuSign manages the contract document signature flow. Use the Send for Signature button to initiate the e-signature process.").

If the contract requires three signatures with corresponding dates, you would enter these tags:

\\sfSignHere1\\ \\sfSignDate1\\

\\sfSignHere2\\ \\sfSignDate2\\

\\sfSignHere3\\ \\sfSignDate3\\

Sample Signature Tags in a Microsoft Word Document

![Sample signature tag in Microsoft Word document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_signtag.png)