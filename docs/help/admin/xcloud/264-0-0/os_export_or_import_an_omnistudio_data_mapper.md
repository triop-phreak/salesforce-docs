---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a0f9321c08cbe30e05457eddc18d5ec2ac08fabbeadbe158ef1a8d4a595a136
title: Export or Import an Omnistudio Data Mapper
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_export_or_import_an_omnistudio_data_mapper.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_export_or_import_an_omnistudio_data_mapper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c79903ba6e311491d28922f765423b2669d9c4bc5b9275eb5803d8607944d38
description: Export or import Data Mappers to use them in another org, such as when you create them in a sandbox. When exporting or importing data packs for Data Mappers, if you encounter Apex limit errors such as heap or CPU limits, reduce the size of the data pack by unselecting dependencies during the export process. Additionally, break the data pack into multiple smaller data packs. As a best practice, we recommend including no more than 10 elements in each data pack.
products:
  - Omnistudio
release: "264"
---
# Export or Import an Omnistudio Data Mapper

Export or import Data Mappers to use them in another org, such as when you create them in a sandbox. When exporting or importing data packs for Data Mappers, if you encounter Apex limit errors such as heap or CPU limits, reduce the size of the data pack by unselecting dependencies during the export process. Additionally, break the data pack into multiple smaller data packs. As a best practice, we recommend including no more than 10 elements in each data pack.

## Export a Data Mapper

You can export a Data Mapper from the new designer with the Salesforce CLI.

Before you begin,[Set Up Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)

1. From a terminal in VS Code, enter this command, and replace the listed variables with the appropriate values.
    
    `sf data export tree --query "SELECT Id, SourceObject,ExpectedInputOtherData,ExpectedOutputJson,Description,ExpectedOutputXml,IsDeletedOnSuccess,IsProcessSuperBulk,OverrideKey,PreviewOtherData,SynchronousProcessThreshold,TargetOutputDocumentIdentifier,GlobalKey,Name,IsAssignmentRulesUsed,IsXmlDeclarationRemoved,XmlOutputTagsOrder,IsSourceObjectDefault,InputParsingClass,ExpectedOutputOtherData,PreviewSourceObjectData,OutputType,PreviewJsonData,IsRollbackOnError,BatchSize,ResponseCacheType,IsNullInputsIncludedInOutput,VersionNumber,OutputParsingClass,Type,IsErrorIgnored,ExpectedInputJson,ExpectedInputXml,RequiredPermission,PreviewXmlData,InputType,ResponseCacheTtlMinutes,TargetOutputFileName,IsFieldLevelSecurityEnabled,PreprocessorClassName, (SELECT Id,MigrationPattern,InputObjectQuerySequence,FormulaResultPath,FormulaSequence,LinkedFieldName,IsDisabled,MigrationCategory,MigrationType,OutputFieldName,MigrationValue,FilterGroup,LinkedObjectSequence,GlobalKey,Name,OutputCreationSequence,DefaultValue,LookupReturnedFieldName,IsRequiredForUpsert,MigrationProcess,FilterDataType,InputObjectName,FormulaExpression,LookupObjectName,MigrationAttribute,MigrationGroup,FilterValue,FilterOperator,InputFieldName,MigrationKey,IsUpsertKey,LookupByFieldName,OutputFieldFormat,TransformValueMappings,OutputObjectName FROM OmniDataTransformItems) FROM OmniDataTransform WHERE Id='data_mapper_id'" --target-org org_alias --plan --output-dir export_directory`
    
    org\_alias
    
    The alias of the org from where you’re exporting the Data Mapper.
    
    export\_directory
    
    The directory in the project where the exported JSON file is stored.
    
    data\_mapper\_id
    
    The ID of the Data Mapper that you want to export. To export all Data Mappers, remove the WHERE clause.
2. Verify whether the file in JSON format is downloaded in the directory.
3. Run the import command.

## Import a Data Mapper

You can import a Data Mapper from the new designer with the Salesforce CLI.

Before you begin, [Set Up Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm).

From a terminal in VS Code, enter this command, and replace the variables with values for your org.

`sf data import tree --plan ./export_directory/OmniDataTransform-OmniDataTransformItem-plan.json --target-org org_alias`

## Export a Data Mapper with Designer on a Managed Package

If you're using the designer on a managed package, you can export a Data Mapper from the Data Mapper Home page.

1. From the App Launcher, find and select **Omnistudio Data Mappers**.
2. Select the version of the Data Mapper that you want to export.
3. Click ![download](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/download_60.png).
4. Select the item to export, and click **Next**.
5. Review the item to export, and click **Next**.
6. If needed, update the name and description.
7. To store the data pack and access it later from the Omnistudio DataPacks tab, select **Add to Library**.
8. To download the data pack to your computer, select **Download**.
9. Click **Done**.

## Import a Data Mapper with Designer on a Managed Package

If you're using the designer on a managed package, you can import a Data Mapper from the Data Mapper Home page.

1. From the App Launcher, find and select **Omnistudio Data Mappers**.
2. Click **Import**.
3. Click **Browse**, select a data pack from your computer that you want to upload, and click **Open**.
4. Click **Next**.
5. Select the item to import, and click **Next**.
6. Review the item to import.
7. Click **Next** and then **Done**.