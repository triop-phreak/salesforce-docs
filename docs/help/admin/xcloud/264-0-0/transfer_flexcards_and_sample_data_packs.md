---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e07a70448da5da09abbeee5209540d1c5f26e6a39a2d9a231855c056746fc12
title: Export and Import Flexcards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/transfer_flexcards_and_sample_data_packs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.transfer_flexcards_and_sample_data_packs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bceadf5706290d7ca3f17541b7aeaed609ac80c202e74b782424c294b7f86a4
description: Import or export Flexcards to use them in another org, such as when you create them in a sandbox or to use sample data packs that Salesforce provides. When exporting or importing data packs for Flexcards, if you encounter Apex limit errors such as heap or CPU limits, reduce the size of the data pack by unselecting dependencies during the export process. Additionally, break the data pack into multiple smaller data packs. As a best practice, we recommend including no more than 10 elements in each data pack.
products:
  - Omnistudio
release: "264"
---
# Export and Import Flexcards

Import or export Flexcards to use them in another org, such as when you create them in a sandbox or to use sample data packs that Salesforce provides. When exporting or importing data packs for Flexcards, if you encounter Apex limit errors such as heap or CPU limits, reduce the size of the data pack by unselecting dependencies during the export process. Additionally, break the data pack into multiple smaller data packs. As a best practice, we recommend including no more than 10 elements in each data pack.

#### See Also

- [Extend Omnistudio Lightning Web Components](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_omnistudio_lightning_web_components_58224.htm&release=264.0.0&type=5 "Customize the behavior and styling of an application by extending Omnistudio Lightning web components. For example, override properties, add other components, or insert HTML.")
- [Clone a Flexcard or Create a New Version](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_versioning_and_cloning_42243.htm&release=264.0.0&type=5 "Consider the available options for copying a Flexcard.")

## Export a Flexcard

To export a Flexcard in the new designer on the standard runtime, use the Salesforce CLI. Omnistudio exports the file in JSON format.

Before you begin:

- [Set up Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm).
- [Authorize your org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth_web_flow.htm).
- Export any related Data Mappers, followed by Integration Procedures. See [Export or Import an Omnistudio Data Mapper](https://help.salesforce.com/s/articleView?id=xcloud.os_export_or_import_an_omnistudio_data_mapper.htm&release=264.0.0&type=5 "Export or import Data Mappers to use them in another org, such as when you create them in a sandbox. When exporting or importing data packs for Data Mappers, if you encounter Apex limit errors such as heap or CPU limits, reduce the size of the data pack by unselecting dependencies during the export process. Additionally, break the data pack into multiple smaller data packs. As a best practice, we recommend including no more than 10 elements in each data pack.") and [Export or Import an Omnistudio Integration Procedure](https://help.salesforce.com/s/articleView?id=xcloud.os_export_or_import_an_omnistudio_integration_procedure.htm&release=264.0.0&type=5 "Export or import Integration Procedures to use them in another org, such as when you create them in a sandbox. When exporting or importing data packs for Integration Procedures, if you encounter Apex limit errors such as heap or CPU limits, reduce the size of the data pack by unselecting dependencies during the export process. Additionally, break the data pack into multiple smaller data packs. As a best practice, we recommend including no more than 10 elements in each data pack.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note When you export a Flexcard using Salesforce CLI, Global Custom CSS is not included in the export. As a workaround for this, after deploying a Flexcard with Global Custom CSS to a target org, reapply the CSS by deactivating and reactivating the Flexcard in the target org. This action regenerates the CSS Attachment in the target org. Alternatively, manually re-enter the custom CSS in the Flexcard Styling modal in the target org after deployment.

1. From a terminal in VS Code, enter this command, and replace the variables with the appropriate values.
    
    `sfdx force:data:tree:export -q "SELECT Description, AuthorName, OmniUiCardKey, OverrideKey, DataSourceConfig, SampleDataSourceResponse, ClonedFromOmniUiCardKey, VersionNumber, Namespace, Name, IsTrackingEnabled, PropertySetConfig, OmniUiCardType, Id, StylingConfiguration, UniqueName from OmniUiCard where id='flexcard_id'" -u org_alias -p -d export_directory -p`
    
    org\_alias
    
    The alias of the org from where you’re exporting.
    
    export\_directory
    
    The directory in the project where the exported JSON is stored.
    
    flexcard\_id
    
    The ID of the Flexcard that you want to export.
2. Verify whether the JSON file is downloaded in the export directory.

## Export a Flexcard from the Designer on a Managed Package

In the designer for a managed package, bulk export Flexcards from the Flexcards list view, or export a single Flexcard from the Flexcard designer as a data pack.

You can’t use Flexcards that you export from Omnistudio in Omnistudio for Vlocity.

1. From the App Launcher, find and select Omnistudio **FlexCards**.
2. Expand a Flexcard and select the version to export.
3. If the Flexcard isn’t active, activate it.
4. Click ![actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/flexcard_header_menu_icon.png), and then select **Export**.
5. Follow the instructions and enter the information as needed.
6. To store the data pack and access it from Omni DataPacks, select **Add To Library**.
7. To store the data pack on your local machine, select **Download**.
8. Click **Done**.

## Export a Flexcard Lightning Web Component from the Designer on a Managed Package

After you activate a Flexcard in the designer on a managed package, download the generated Lightning web component to inspect its code. You can’t redeploy the Lightning web component back into your org.

1. From the App Launcher, find and select Omnistudio **FlexCards**.
2. Expand a Flexcard and select the version to export.
3. If the Flexcard isn’t active, activate it.
4. Click ![actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/flexcard_header_menu_icon.png), and then select **Download LWC**.
5. Click **Done**.

## Import a Flexcard

To import a Flexcard in the new designer on standard runtime, use the Salesforce CLI. Omnistudio exports the file in JSON format.

Before you begin:

- [Set up Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm).
- Import any related Data Mappers, followed by Integration Procedures.
    
    See [Export or Import an Omnistudio Data Mapper](https://help.salesforce.com/s/articleView?id=xcloud.os_export_or_import_an_omnistudio_data_mapper.htm&release=264.0.0&type=5 "Export or import Data Mappers to use them in another org, such as when you create them in a sandbox. When exporting or importing data packs for Data Mappers, if you encounter Apex limit errors such as heap or CPU limits, reduce the size of the data pack by unselecting dependencies during the export process. Additionally, break the data pack into multiple smaller data packs. As a best practice, we recommend including no more than 10 elements in each data pack.") and [Export or Import an Omnistudio Integration Procedure](https://help.salesforce.com/s/articleView?id=xcloud.os_export_or_import_an_omnistudio_integration_procedure.htm&release=264.0.0&type=5 "Export or import Integration Procedures to use them in another org, such as when you create them in a sandbox. When exporting or importing data packs for Integration Procedures, if you encounter Apex limit errors such as heap or CPU limits, reduce the size of the data pack by unselecting dependencies during the export process. Additionally, break the data pack into multiple smaller data packs. As a best practice, we recommend including no more than 10 elements in each data pack.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

You cannot import Flexcards with an existing Flexcard name and author combination.

From a terminal in VS Code, enter this command, and replace the variables with the appropriate values.

sfdx force:data:tree:import -p ./export\_directory/OmniUiCard-plan.json -u org\_alias

org\_alias

The alias of the org from where you’re exporting.

export\_directory

The directory in the project where the exported JSON is stored.

## Import a Flexcard to the Designer on a Managed Package

Import a Flexcard as a data pack from another environment into your org.

1. From the App Launcher, find and select **Flexcards**.
2. Click **Import** and then follow the instructions.
3. If you use a Flexcard created for Omnistudio for Managed Packages, convert the objects to Omnistudio standard objects:
    1. Activate the Flexcard.
    2. Click ![actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/flexcard_header_menu_icon.png), and then select **Deploy Standard Runtime Compatible LWC**.