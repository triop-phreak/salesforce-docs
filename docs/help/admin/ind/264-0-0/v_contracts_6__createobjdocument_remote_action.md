---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 648dc973e72f05535acd2da57ad6ed558e547dc69aa33402cddcb16dca236000
title: 6. CreateObjDocument remote action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_6__createobjdocument_remote_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_6__createobjdocument_remote_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d33e58962bdd08d35cbf7cca59be3afc5f90c91b5232091b1de26a54d712cdb5
description: This is a remote action to create a document on objects. Vlocity uses the input parameters set up in Step 5 for the remote action.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# 6\. CreateObjDocument remote action

This is a remote action to create a document on objects. Vlocity uses the input parameters set up in Step 5 for the remote action.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

This step is required only if you're using Vlocity Web Templates. You can ignore this step for DOCX or PPTX templates.

Vlocity accesses data in the remote action class in the following ways:

- The Inputs map: This map contains all the Omniscript data and it may be costly to pass all the data to the remote action.
- The Options map: This map uses selective key-value pair data. In the Generic Document Generation Omniscript, Vlocity passes required data through the Options map. The Context ID, TemplateID, and useTemplateDRExtract are set on this map.

## Remote Action Class

The class name is ObjectDocument Service. The Method Name is createObjectDocument.

The class generates all the document section with its section content in HTML. It is a managed package class and not directly accessible to partners.

The method "createObjectDocument" uses the following input parameters for generating the document.

- Template ID: This is a required and case-sensitive key that must always be passed in the Options map.
- Context ID: This is an optional and case-sensitive key that must always be passed in the Options map.
- UseTemplateDRExtract:
    
    When set to Yes, the token values are extracted from the Omnistudio Data Mapper that is associated with the selected Contract Document template.
    
    When set to No, the token values must be available in Omniscript data and mapped in the selected Contract Document Template Data Mapper. If you select this option, you must map all the tokens in the Data Mapper Mapping of the template that is mapped with the Omniscript data.
    
    Remote Timeout (ms): By default, the response of the remote call must return in 30 seconds or the call will time out. If you need to set up requests longer to complete, you can configure a longer timeout (up to 120 seconds).
    
    Remote action in the queue: To run the remote action in the queue, you must first select CreateObjDocument. After that, click "Edit as JSON." Then set the useQueueableApexRemoting as true in the Create Object Document Remote Action. You must add it in two places.
    
    ![The CreateObjDocument step in the Omniscript Designer, shown in JSON.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/omniscriptqueueableapexremoting2.png)