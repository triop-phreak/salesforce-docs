---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58ad2604d2e75cbb4ccddcd7c52a5c3fc5ce66f9edf8158381f614cb06006f8b
title: Limitations of Contract Comparison Previewer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_limitations_for_contract_comparison_previewer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_limitations_for_contract_comparison_previewer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1558385e459258ff2a673c2a2d193c7985f2a0edba9ad4efed9071016610c3d
description: The limitations of the contract comparison feature include support for only DOCX documents. The feature also has a cap on the maximum preview size, default page count limits, and variation in preview generation time. If the document preview fails, especially for larger files, you can download the comparison document to view the differences.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Limitations of Contract Comparison Previewer

The limitations of the contract comparison feature include support for only DOCX documents. The feature also has a cap on the maximum preview size, default page count limits, and variation in preview generation time. If the document preview fails, especially for larger files, you can download the comparison document to view the differences.

- The comparison feature supports only DOCX documents.
- The time the system takes to generate the difference document preview depends on the document size and other factors.
- The preview supports documents up to 25 MB.
- The files up to 2 MB and 50 pages result in faster preview generation and a better user experience.
- The default page count supported for previewing the document with differences depends on the Salesforce infrastructure. Salesforce supports up to 500 pages in First-party infrastructure and 100 pages in Hyperforce infrastructure. To adjust these limits, contact Salesforce Customer Support.
- The Comparison Document Preview displays document version differences in balloon style only. To view changes inline, download the document using the Download icon and open it in Microsoft Word.