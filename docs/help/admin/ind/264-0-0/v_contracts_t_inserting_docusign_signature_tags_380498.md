---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 804dd71f473e8c44adbba76515c0bdacaf617e288513cbb1c1a0111e01b87468
title: Inserting DocuSign Signature Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_inserting_docusign_signature_tags_380498.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_inserting_docusign_signature_tags_380498.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2e577847a3fddddedd25c075b5ae7c2527a74fcb543d178ffee82e015ca1ab5
description: In Vlocity Web Templates, you can create signature sections. In Vlocity Document Templates based on Microsoft Word or Microsoft PowerPoint documents, you must insert the DocuSign signature tags directly into the Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) file.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Inserting DocuSign Signature Tags

In Vlocity Web Templates, you can create signature sections. In Vlocity Document Templates based on Microsoft Word or Microsoft PowerPoint documents, you must insert the DocuSign signature tags directly into the Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) file.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

To ensure seamless eSignature functionality, don’t modify existing anchor tab settings or create duplicate settings in docusign portal. These settings are critical for proper operation, and any changes—whether in custom settings or within the eSignature platform may lead to unexpected behavior, errors, or disruptions.

You can insert the following DocuSign signature tags into Microsoft Word and Microsoft PowerPoint files:

- Sign Here tags: \\vlcSignHere1\\ through \\vlcSignHere5\\
- Date Signed tags: \\vlcSignDate1\\ through \\vlcSignDate5\\
- Initial Here tags: \\vlcInitialHere1\\ through \\vlcInitialHere5\\

For example, if the contract requires three signatures with corresponding dates, you would enter these tags:

\\vlcSignHere1\\ \\vlcSignDate1\\

\\vlcSignHere2\\ \\vlcSignDate2\\

\\vlcSignHere3\\ \\vlcSignDate3\\

**Sample Signature Tags in a Microsoft Word Document**

![Example Word document showing four Docusign tags that are \\vlcSingHere1\\,vlcSignDate1\\,vlcSignHere2\\, and vlcSignDate2\\.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/word_signatures.jpg)

When you send the contract to DocuSign, DocuSign requires that the selected signer places his or her signature on the Designated Signer tab. For more information about sending contracts for signatures, see [Submitting a Contract for eSignature](https://help.salesforce.com/s/articleView?id=ind.v_contracts_submitting_a_contract_for_esignature_377070.htm&release=264.0.0&type=5 "DocuSign manages the contract document signature flow. After DocuSign gathers the signatures, DocuSign sends the signed contract document back. Vlocity CLM can automatically attach the signed contract document to the latest version of the contract. Vlocity CLM and DocuSign are integrated to use eSignatures.").

![An example DocuSign screenshot showing the Document screen and tags.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_contracts_signers.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

The ability to create document templates based on Microsoft Word and Microsoft PowerPoint documents is available only in and later.