---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60594eaef84c8dff6a85c515bf11775c6b4de46d733fb373337c8c49d46fb731
title: 5. Set Values step
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_5__set_values_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_5__set_values_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6881837b28699b64466b432c1f44f1606039d9b30c9fccf3edb51f8d35ee857
description: The type of values are set according to whether the Vlocity Web templates or the DOCX and PPTX templates are set up.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# 5\. Set Values step

The type of values are set according to whether the Vlocity Web templates or the DOCX and PPTX templates are set up.

## Vlocity Web Templates

See the following ContextID, QID, templateID, and TemplateType in the following screenshot. This is used in Step 6 for the remote call. You can add more mappings if your remote action requires them for processing.

![The Set Values step in the Omniscript Designer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/omniscriptsetvaluesmapping.png)

## DOCX and PPTX Templates

Optional: You can use an additional element name "UseTemplateDRExtract." This controls whether CLM uses the Extract Omnistudio Data Mapper specified on the Document Template, or whether CLM provides extracted data in the Omniscript to the template.

- "UseTemplateDRExtract" element set to Yes means the token values are extracted from the Data Mapper Extract associated with the selected template.
- "UseTemplateDRExtract" element set to No means the token values must be available in the Omniscript data and mapped in the Template Data Mapper Mapping of the template mapped with the Omniscript data.

Optional: If you're using Summer '19 or higher, you can use the values for attachFileFormat to control the formatting of the documents attached to contracts automatically.

You can set it with the following options:

- None
- PDF
- DOCX
- PPTX
- DOCX, PDF
- PPTX, PDF

![The attachFileFormat value in the Set Values step in the Omniscript Designer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/attachfileformat.png)