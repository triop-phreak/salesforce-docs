---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42277ece77f0f964bea5c40c63d0a0fa2f05a6b899e3d7b443e54a9e515a806b
title: multiDocxLwc Omniscript Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_multidocxlwc_omniscript_steps_388902.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_multidocxlwc_omniscript_steps_388902.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c926535a11674815f6b3f3823f40ce1ca003a719923f611af31ddb7b80c7fc6e
description: You can use the multiDocxLwc Omniscript to generate documents from more than one document template at a time. It supports both Microsoft Word templates and Microsoft PowerPoint templates.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# multiDocxLwc Omniscript Steps

You can use the multiDocxLwc Omniscript to generate documents from more than one document template at a time. It supports both Microsoft Word templates and Microsoft PowerPoint templates.

## Enter Object ID

You’re required to make a selection for both fields.

**ObjectId** Salesforce Object ID

**Template Type** Microsoft Word DOCX document template or Microsoft PowerPoint PPTX document template

![On this window you need to enter the ObjectID and template type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_multidocxlwcomniscript_step1.png)

## Pick A Template

You can select more than one document template, but you must select at least one. Also, you can search for document templates in the Search box.

![On the pick a template window select the templates that you want to use for document generation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_multidocxlwcomniscript_step2.png)

## Generation Options

Optional: Select options for downloading, attaching, document generation, and PDF generation. Defaults are displayed in the fields, but you can select the option of **\--clear--** if you don’t want to use those values.

![On the generation options window select options for downloading, attaching, document generation, and PDF generation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_multidocxlwcomniscript_step3.png)

## Arrange Templates

Change the order of the templates by dragging and dropping. Also, select which templates are using their Omnistudio Data Mapper data. If **UseDRData** checkbox is selected, data comes from the template's Data Mapper. If it isn't selected, you’ll provide data extracted within the Omniscripts to the template. The SetValues Omniscript property stores the data.

![You can drag lines to rearrange the order of the document templates, this changes the order in which the documents are generated.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_multidocxlwcomniscript_step4.png)

## Generate Document

After you generate the document, you can merge your multiple documents into one PDF document if you would like. If you selected only one template, you don’t see this option.

![Using the Merge PDF Documents button you can merge your multiple documents into one PDF document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_multidocxlwcomniscript_step6.png)

## Generate Merge Document

Download the PDF of the merged documents after the Omniscript generates it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

The size limit for final document after merging all generated documents is 25 MB.

![Output of the generated document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_multidocxlwcomniscript_step7.png)