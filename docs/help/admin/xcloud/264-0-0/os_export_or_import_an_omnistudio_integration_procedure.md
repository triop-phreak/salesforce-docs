---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1021c5d383bc4f2796206cb0ec1be5e42e995b51d371fdb3c3ebf5014b289b5c
title: Export or Import an Omnistudio Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_export_or_import_an_omnistudio_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_export_or_import_an_omnistudio_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16f36fb6961a13111f85eeadcf8e021500198a7f57a89c668fd2295ed336e6a5
description: Export or import Integration Procedures to use them in another org, such as when you create them in a sandbox. When exporting or importing data packs for Integration Procedures, if you encounter Apex limit errors such as heap or CPU limits, reduce the size of the data pack by unselecting dependencies during the export process. Additionally, break the data pack into multiple smaller data packs. As a best practice, we recommend including no more than 10 elements in each data pack.
products:
  - Omnistudio
release: "264"
---
# Export or Import an Omnistudio Integration Procedure

Export or import Integration Procedures to use them in another org, such as when you create them in a sandbox. When exporting or importing data packs for Integration Procedures, if you encounter Apex limit errors such as heap or CPU limits, reduce the size of the data pack by unselecting dependencies during the export process. Additionally, break the data pack into multiple smaller data packs. As a best practice, we recommend including no more than 10 elements in each data pack.

## Export an Integration Procedure

You can export an Integration Procedure by using the Salesforce CLI.

Before you begin:

- [Set up Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)
- If you want to export Integration Procedures that call associated Data Mappers, see [Export or Import Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_export_or_import_an_omnistudio_data_mapper.htm&release=264.0.0&type=5 "Export or import Data Mappers to use them in another org, such as when you create them in a sandbox. When exporting or importing data packs for Data Mappers, if you encounter Apex limit errors such as heap or CPU limits, reduce the size of the data pack by unselecting dependencies during the export process. Additionally, break the data pack into multiple smaller data packs. As a best practice, we recommend including no more than 10 elements in each data pack.") and complete the steps.

1. From a terminal in VS Code, enter this command, and replace the variables with values for your org.
    
    `sf data export tree --query "SELECT IsMetadataCacheDisabled, IsTestProcedure, Description, OverrideKey, Name, OmniProcessKey, Language, PropertySetConfig, LastPreviewPage, OmniProcessType, ElementTypeComponentMapping, SubType, ResponseCacheType, IsOmniScriptEmbeddable, CustomJavaScript, IsIntegrationProcedure, VersionNumber, DesignerCustomizationType, Namespace, Type, RequiredPermission, WebComponentKey, IsWebCompEnabled,(SELECT Description, DesignerCustomizationType, Name, EmbeddedOmniScriptKey, IsActive, Type, ParentElementId, PropertySetConfig, SequenceNumber, Level, Id from OmniProcessElements) from OmniProcess where OmniProcessType='Integration Procedure' AND id='integration_procedure_id'" --target-org org_alias --plan --output-dir export_directory`
    
    org\_alias
    
    The org from where you’re exporting the Integration Procedure.
    
    export\_directory
    
    The directory in the project where the exported JSON file is stored.
    
    integration\_procedure\_id
    
    The ID of the Integration Procedure that you want to export.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    Don't include `isActive=true` on OmniProcess when you export the Integration Procedure.
2. Verify whether the file in JSON format is downloaded in the directory.
3. Run the import command.

## Import an Integration Procedure

You can import an Integration Procedure by using the Salesforce CLI.

Before you begin, [Set Up Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm).

From a terminal in VS Code, enter this command, and replace the variables with values for your org.

```
sf data import tree --plan ./export_directory/OmniProcess-OmniProcessElement-plan.json --target-org org_alias
```

org\_alias

The alias of the org where you’re importing.

export\_directory

The directory in the project where the exported JSON is stored.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

If the exported JSON file has `isActive=true`, the import operation fails.

## Export an Integration Procedure from the Designer on a Managed Package

If you're using the designer on a managed package, you can export an Integration Procedure from the Integration Procedure Home page.

1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
2. Select the version of the Integration Procedure that you want to export.
3. Click ![download](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/download_60.png).
4. Select the item to export, and click **Next**.
5. Review the item to export, and click **Next**.
6. If needed, update the Name and Description.
7. To store the data pack and access it later from the Omnistudio DataPacks tab, select **Add to Library**.
8. To download the data pack to your computer, select **Download**.
9. Click **Done**.

## Import an Integration Procedure to the Designer on a Managed Package

If you're using the designer on a managed package, you can import an Integration Procedure from the Integration Procedure Home page.

1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
2. Click **Import**.
3. Click **Browse**, select a data pack from your computer that you want to upload, and click **Open**.
4. Click **Next**.
5. Select the item to import, and click **Next**.
6. Review the item to import.
7. Click **Next** and then **Done**.