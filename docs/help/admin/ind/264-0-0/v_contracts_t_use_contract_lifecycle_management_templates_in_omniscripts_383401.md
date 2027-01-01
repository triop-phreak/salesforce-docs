---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a786ec5dc56e81ac0a9d3aa4aeb52a797e3e994ea8576010319228eae411d5e
title: Use Contract Lifecycle Management Templates in Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_use_contract_lifecycle_management_templates_in_omniscripts_383401.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_use_contract_lifecycle_management_templates_in_omniscripts_383401.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ce02da926190361649d591bbe569d8b5a4030611b2c55f34d249685b112ab22
description: CLM uses the default templates in the Generic Document Generation Omniscript. You can copy and save this Omniscript to make your own changes to it.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Use Contract Lifecycle Management Templates in Omniscripts

CLM uses the default templates in the Generic Document Generation Omniscript. You can copy and save this Omniscript to make your own changes to it.

For details, see [Customizing the Generic Document Generation Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_customizing_the_generic_document_generation_omniscript.htm&release=264.0.0&type=5 "The Generic Document Generation Omniscript applies to JSON-based templates only. Read about each step and how Vlocity designed the Omniscript to work. You can clone and modify it as needed, and launch it from any page or from any record.").

To change the CLM template that you use in an Omniscript, you need to enter that template's HTML template Id.

1. Go to the **Vlocity Omniscript Designer** tab.
2. Find the **Generic Document Generation** Omniscript.
3. Expand it and click the version that you want to edit.
4. If the version is active, choose **Deactivate** from the picklist on the right.
5. Under **Generate Document**, click one of the following, depending on the type of template you're adding.
    
    GenerateDocumentWordPPT: DOCX or PPTX template
    
    GenerateDocumentWebTemplate: Web template
6. In the HTML Template Id field, enter the template ID of your customized template.
    
    ![HTML Template ID screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/htmltemplateid.png)
7. If you deactivated the template, return to the **Vlocity Omniscript Designer** tab and click **Activate**.