---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33120d26e90b39deca21c68eaf7847104ac4ef99e6ce8eb9c6548b267aab105c
title: Quote Proposal OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_quote_proposal_omniscript_518099.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_quote_proposal_omniscript_518099.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 049964e1127c1e4acfe79ee06cf79818657ded15ebe46bb7c4f1b444e3149ffd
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

## What's in It

The Quote Proposal OmniScript structure looks like this in the Visual Design Studio.

The components are:

1. drGetTemplateId
    
    - Component type: Data Mapper Extract Action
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