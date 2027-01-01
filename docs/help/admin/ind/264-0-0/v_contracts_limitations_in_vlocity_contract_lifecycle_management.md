---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41289e1c518d5b2003f5297059da11b0e64d5d9496fb7fef18ac80569d98a7aa
title: Limitations in Vlocity Contract Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_limitations_in_vlocity_contract_lifecycle_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_limitations_in_vlocity_contract_lifecycle_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c5decd366e8ac18309562600574c054fb4ba09e70d6de402ad03ef9af61c988
description: Here's a list of known limitations in Vlocity Contract Lifecycle Management.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Limitations in Vlocity Contract Lifecycle Management

Here's a list of known limitations in Vlocity Contract Lifecycle Management.

- Vlocity Contract Lifecycle features aren't supported in Salesforce mobile apps or in browsers opened on mobile and tablet devices.
- For customers who upgrade to Summer '24 up to 250.4 version:
    
    - The contract document viewer doesn't load the PDF-generated document for web templates. Salesforce recommends you to set the **Auto Generate Doc File Type** contract type to only Word.
    - The **Check Out to Customize** contract action doesn't work for web templates when the **Contract Document Attach Option** contract type is set to Word, PDF. To use the Check Out to Customize contract action, you can set the Contract Document Attach Option contract type to only Word.