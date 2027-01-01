---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a49e5c7d06199d9d747ccf00fb4a5829b00b5bf91d19a7aa4108c17fef04ce5
title: Exporting a Contract Document Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_exporting_a_contract_document_template_383965.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_exporting_a_contract_document_template_383965.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2616b7d22080a81c73a40222d2b7bea4a38102dac3c839a80c2671442cd48f9c
description: Export contract document templates in a DataPack and add to libraries or other Salesforce orgs.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Exporting a Contract Document Template

Export contract document templates in a DataPack and add to libraries or other Salesforce orgs.

1. Go to the Vlocity Document Template tab.
2. Expand the template to export.
3. Click **Export**.
    
    ![UI of export button next to the document template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatetab_export.jpg)
    
    The **Export DataPack** dialog box opens.
    
    By default, the template and all of its sections are selected.
    
    ![UI of export data pack with document template and document clause sections selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_exportdatapackdialog_contractexport.jpg)
4. To remove sections from the import, expand the **DocumentTemplateSection** list to clear the check boxes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    Click **Select None** to clear all of the selections. Click **Select All** to select all sections.
5. Click **Next**.
6. Review the DataPack export list.
7. Click **Next**.
    
    ![The Export DataPack window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_exportdatapackdialog_contractexport02.jpg)
8. Enter the following information:
    
    - **Name** is the name of the DataPack.
    - **Type** is the primary object type of the DataPack contents, in this case, **Document Template**.
    - **Description** is a brief description of what the DataPack contains.
9. Select one or more of the following options:
    
    - To add a copy of the DataPack to the **Vlocity DataPacks – Published** tab, select **Add to Library**.
    - To make the DataPack accessible to other Salesforce orgs, select **Published**.
    - To create a new version of this DataPack, select **Create New Version**. To overwrite the current version of this DataPack, clear **Create New Version**.
    - If necessary, in **Version**, enter the version number.
10. Click **Done**.
    
    The DataPack is downloaded as a .json file.