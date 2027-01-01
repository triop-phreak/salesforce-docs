---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97cd1052f102995ad90af0cfc4a2f57291cfef7c81146b732d02ebdef6d0e106
title: Quote Proposal OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_quote_proposal_omniscript_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_quote_proposal_omniscript_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 250660caf805adebf7b3bc5fcbc7662f516026735f8190ab68a2a0cc96ad4630
description: For the lines of business that need documents that contain the details of a quote (rather than or in addition to showing the quote details on the UI), this OmniScript can create quote documents.
products:
  - Insurance
release: "264"
---
# Quote Proposal OmniScript

For the lines of business that need documents that contain the details of a quote (rather than or in addition to showing the quote details on the UI), this OmniScript can create quote documents.

This OmniScript isn't meant to be used alone. It's called by other OmniScripts or UIs in the Property & Casualty Application Suites. They are:

- Homeowners Quote OmniScript

## How It Works

The Quote Proposal OmniScript takes the quote data (created by previous steps in the flow that uses this OmniScript), creates a quote proposal document, and makes it available for emailing to the proposed customer either as a PDF or as a Word/PowerPoint document.

Here's what it looks like in the Homeowners Quote OmniScript:

![Illustrates the proposal document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propertyquoteos_quoteproposaldoc.png)

## What's in It

The components are:

1. drGetTemplateId
    
    - Component type: Omnistudio Data Mapper Extract Action
    - What it does: Gets the document template that the OmniScript will use to create the quote documents.
    - Calls: **ins\_ExtDocumentTemplateId\_QuoteProposalOS**
2. setRequiredValues
    
    - Component type: Set Values
    - What it does: Maps values for elements that will be used to create and populate the document contents
    - Calls: None
3. setGenerationOptions
    
    - Component type: Set Values
    - What it does: Maps values for elements that will be used to create and display the document files in different formats
    - Calls: None
4. generateDocument
    
    1. GenerateDocumentWord
        
        - Component type: Custom Lighting Web Component
        - What it does: Uses Vlocity CLM to generate a Word document
        - Calls: **vlocity\_ins\_\_clmOsDocxGenerateDocument**
    2. EmailWordDocument
        
        - Component type: Email Action
        - What it does: Creates a button that on-click emails the Word format quote document to the specified contact list, in this case %proposalRecipientEmail%
        - Calls: None
    3. EmailPDFDocument
        
        - Component type: Email Action
        - What it does: Creates a button that on-click emails the PDF format quote document to the specified contact list, in this case %proposalRecipientEmail%
        - Calls: None