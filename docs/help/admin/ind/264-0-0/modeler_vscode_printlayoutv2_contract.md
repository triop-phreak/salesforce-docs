---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d37d069347453b9f410a24d482f67f48a136f79377ff0e33a9668a0a4e9ac0a
title: PrintLayout V2 Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_printlayoutv2_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlayoutv2_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29dd2964c9d5bedf30a5a2df3b671c1cf953be56080c535b7e55c9a6581de351
description: Customize the look and feel of reports and invoices, add logos and signatures, and preview the PDF print layout of your reports.
products:
  - Consumer Goods
release: "264"
---
# PrintLayout V2 Contract

Customize the look and feel of reports and invoices, add logos and signatures, and preview the PDF print layout of your reports.

PrintLayout V2 contract enables the print preview functionality in the Consumer Goods Cloud offline mobile app. Use this functionality to preview a report or invoice the way it appears on the printed page by designing a print layout contract. It’s mainly defined with simple XHTML, but there are other interesting features that you can explore. Every PrintLayout V2 contract that you create is stored in the PL folder of an object.

- **[PDF Creation](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_enablepdf.htm&release=264.0.0&type=5)**  
    To enable the creation of a PDF report, define a PRINTV2 action in the Process contract using its attributes and child elements. For example, the process with PrintV2 Action in core contracts is Order::HeaderTabProcess.
- **[PrintLayout V2 Structure](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_printout.htm&release=264.0.0&type=5)**  
    You can easily create a contract by cloning a PrintLayout V2 contract and modifying it to suit your needs.
- **[The Basics](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_basic.htm&release=264.0.0&type=5)**  
    Know more about how to use the elements of PrintLayout.
- **[Custom Font Setup](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlayout_custom_font_setup.htm&release=264.0.0&type=5)**  
    Set up custom fonts to enable PDF printing of reports in custom or non Latin fonts such as Korean, Chinese, or Thai in the Consumer Goods Cloud offline mobile app. First add the custom font as an external file and then define the font family in VS Code based Modeler.