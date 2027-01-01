---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81beb08852163164a09cd0ecc9be607d907351e689ee041bb3addc5f8ef8421a
title: Export and Import Document Template Custom Classes for Omnistudio Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_export_and_import_foundation_document_template_custom_classes_393202.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_export_and_import_foundation_document_template_custom_classes_393202.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 784bc93e5b30d9b67469a49aeb010abeb2fba895c36e31147e3cbf6df21f26f6
description: If a Document Template uses a custom class, and you want to export the template from one org and import it into another org, you must move the custom class first. Importing a Document Template fails if the target org can't find the custom class associated with it.
products:
  - Omnistudio Document Generation
release: "264"
---
# Export and Import Document Template Custom Classes for Omnistudio Document Generation

If a Document Template uses a custom class, and you want to export the template from one org and import it into another org, you must move the custom class first. Importing a Document Template fails if the target org can't find the custom class associated with it.

In the **Execute Anonymous** window, run the following script:

`List<omnistudio__DocumentTemplate__c> templates= [SELECT Id, Name, omnistudio__VersionNumber__c, CreatedDate, omnistudio__ExternalID__c FROM omnistudio__DocumentTemplate__c]; if(templates != null && templates.size() > 0) {    for(omnistudio__DocumentTemplate__c t: templates )    {       if( String.isBlank(t.omnistudio__ExternalID__c) )       {          t.omnistudio__ExternalID__c = t.Name + '/' + t.omnistudio__VersionNumber__c + '/' + userInfo.getOrganizationName()+ '/' + t.CreatedDate.getTime();       }    }    update templates; }`

## Export a Document Template

You can transfer document templates from a source org to another org using the export functionality. Export document templates up to 5.5 MB in size, if the template exceeds this limit, the export request won't be processed.

1. Go to the Document Template tab.
2. Expand the template to export.
3. Click **Export**.
    
    The **Export DataPack** dialog box opens.
    
    By default, the template are selected.
4. Click **Next**.
5. Review the DataPack export list.
6. Click **Next**.
    
    ![The Export DataPack window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/salesforce_exportdatapackdialog_contractexport02.jpg)
7. Enter the following information:
    
    - **Name** is the name of the DataPack.
    - **Type** is the primary object type of the DataPack contents, in this case, **Document Template**.
    - **Description** is a brief description of what the DataPack contains.
8. Select one or more of the following options:
    
    - To add a copy of the DataPack to the **Vlocity DataPacks – Published** tab, select **Add to Library**.
    - To make the DataPack accessible to other Salesforce orgs, select **Published**.
    - To create a new version of this DataPack, select **Create New Version**. To overwrite the current version of this DataPack, clear **Create New Version**.
    - If necessary, in **Version**, enter the version number.
9. Click **Done**.
    
    The DataPack is downloaded as a .json file.

## Import a Document Template

To import a document template:

1. Go to the Document Template tab.
2. Click **Import Template**.
    
    The **Select File** dialog box opens.
3. Click **Browse**.
4. Find the .json file to import and click **Open**.
5. Click **Next**.
    
    The **Select Items to Import** dialog box opens.
6. Select the template to import.
7. Click **Next**.
8. Review the items to import.
9. Click **Next**.
10. When the **Import Complete** message opens, click **Done**.