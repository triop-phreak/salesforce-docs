---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d6d4f8dc2cb232a55296409dcbae4d7f1415e4cb145da30b4a170e03252ecec
title: Use CLI to Deploy Changes from a Sandbox to Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dev/guides/dc-deploy_data_kit_using_cli.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dev/guide/dc-deploy_data_kit_using_cli.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80fb5f35f1933d6ce3a5f976f0302ba660f90febf0ad0fb512321d5e929ec205
products:
  - Data 360
---
# Use CLI to Deploy Changes from a Sandbox to Data 360

As a Salesforce developer, you can move your Data 360 metadata and process definitions for Data 360 features between sandbox orgs or between production orgs. To accomplish this, you use a temporary sandbox org that has Data 360 enabled and provisioned.

1. Deploy the data from the production org to the temporary sandbox org.
2. Deploy those changes from the temporary sandbox to a sandbox linked to the new production org.
3. Push the changes from the linked sandbox into the new production org.
4. Add the feature metadata that you want to deploy to a DevOps data kit.
5. After the metadata is in the data kit, retrieve it into a Salesforce DX project manifest.
6. Finally, you can deploy the metadata to the production org.

When you deploy changes from a sandbox, you can deploy them back to the production org or to another sandbox.
This process involves multiple steps in both Data 360 and the Salesforce Platform. Bookmark this page or keep it open in a separate window to refer to this topic.

For simplicity, this topic uses the term “production,” which can refer to the production org from which the sandbox was created.

## Required Permissions

| User Permission Set Needed | |
|---|---|
| To deploy data kit components: | Permission set: Data Cloud Architect |

## Before You Begin

Make sure to complete these prerequisites before you create and start working on a Salesforce DX project.

- Create a deployment connection between the production org and the sandbox org. See [Authorize a Deployment Connection](https://help.salesforce.com/s/articleView?id=t_changesets_deployment_connection.htm).
- Install VS Code. See [Install Salesforce Extensions Visual Studio Code](https://developer.salesforce.com/tools/vscode/en/vscode-desktop/install#visual-studio-code).
- Install the Salesforce CLI. See [Install Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm).
- Install the Salesforce Extension Pack (Expanded) for VS Code. See [Salesforce Extension Pack (Expanded)](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode-expanded).

## 1. Create a Salesforce DX Project with Manifest

1. Open the VS Code editor and from VS Code Command Palette, run `SFDX: Create Project with Manifest`. See [Create Project](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/create-project.html).
2. In the `sfdx-project.json` file, specify the login URL for the production org, which is https://login.salesforce.com.
3. In the `sfdx-project.json` file, specify the login URL for the sandbox org, which is https://test.salesforce.com.

   ![Salesforce DX project JSON file for DevOps data kit](https://developer.salesforce.com/docs/media/data-cloud-dev/DataKit_Project_JSON.png)

## 2. Authorize Sandbox Org and Production Org

1. Authorize the sandbox org and the production org to work with your Salesforce DX project. See [Authorize your Production Org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth_prod_org.htm).

## 3. Create a Data Space in the Sandbox Org and Production Org

1. Go to Data Cloud Setup and create a data space in the sandbox org and the production org. See [Create a Data Space](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_bundle_package_kits.htm).

> **Note:** In Data Cloud Setup, make sure that the data space with the same prefix name exists in both the sandbox org and the production org.

## 4. Create a DevOps Data Kit

1. In your sandbox org, go to Data Cloud Setup and create a data kit. See [Create a Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_bundle_package_kits.htm).
2. For Data Kit Type, select **DevOps**.
3. Add Data 360 components that you want to deploy from the DevOps data kit and review the publishing sequence for these components. The components that you can add include data streams, data lake objects, calculated insights, and data graphs. See [Data 360 in a Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox.htm).

## 5. Download the Manifest.XML File

1. In your sandbox org, under Developer Tools, click **Data Kits**.
2. Select the DevOps data kit, and then click **Download Manifest**. To download the manifest file programmatically, use the [get data kit manifest](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Data-Kits/paths/~1ssot~1datakit~1%7BdataKitDevName%7D~1manifest/get) Connect REST API endpoint.  
   The `package.xml` file that you downloaded contains all the metadata components related to the DevOps data kit. Use this `package.xml` file in your Salesforce DX project to retrieve the data kit metadata.

Sample `package.xml` file for a data kit.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <fullName>pkgts2</fullName>
  <types>
      <members>DMO1__dlm</members>
      <members>DMOop1__dlm</members>
      <name>CustomObject</name>
  </types>
  <types>
      <members>AwsS3</members>
      <name>DataKitObjectDependency</name>
  </types>
  <types>
      <members>AwsS3</members>
      <members>Batch11</members>
      <name>DataKitObjectTemplate</name>
  </types>
  <types>
      <members>datakit2</members>
      <name>DataPackageKitDefinition</name>
  </types>
  <types>
      <members>datakit2_1732213958278</members>
      <members>datakit2_1732213958421</members>
      <members>datakit2_1732213958656</members>
      <members>datakit2_1732213988879</members>
      <members>datakit2_1732213989229</members>
      <name>DataPackageKitObject</name>
  </types>
  <types>
      <members>AwsS3_AwsS3</members>
      <name>DataSource</name>
  </types>
  <types>
      <members>Bundlets1</members>
      <name>DataSourceBundleDefinition</name>
  </types>
  <types>
      <members>DLO11</members>
      <name>DataSourceObject</name>
  </types>
  <types>
      <members>datakit2AwsS3_AwsS3DataSourceDMO1DataSourceJZHYoegdujwUGBf</members>
      <members>datakit2AwsS3_AwsS3DataSourceObjectDMO1DataSourceObjectWwkQlMbpUjErQBF</members>
      <members>datakit2AwsS3_AwsS3InternalOrganizationDMO1InternalOrganizationleFQxiQKLSPEBrp</members>
      <members>datakit2AwsS3_AwsS3bikeidDMO1bikeidBSdUXrIWtNfUoBz</members>
      <members>datakit2AwsS3_AwsS3birthyearDMO1birthyearMnDuqEYfudxWiDr</members>
      <members>datakit2AwsS3_AwsS3from_station_idDMO1from_station_iduAtMJSQbYTugGWh</members>
      <members>datakit2AwsS3_AwsS3from_station_nameDMO1from_station_nameiRzVURCdjCGIeiX</members>
      <members>datakit2AwsS3_AwsS3genderDMO1genderRRhqQXBjfcbpqsA</members>
      <members>datakit2AwsS3_AwsS3starttimeDMO1starttimebTbvJqczSPHjcmn</members>
      <members>datakit2AwsS3_AwsS3stoptimeDMO1stoptimeOWtTxELmgGQaioP</members>
      <members>datakit2AwsS3_AwsS3to_station_idDMO1to_station_idziJrlWYHKUJRwRk</members>
      <members>datakit2AwsS3_AwsS3to_station_nameDMO1to_station_nameDPVSZlNiFasEfwx</members>
      <members>datakit2AwsS3_AwsS3trip_idDMO1trip_idOmTHYIGqMtouGmZ</members>
      <members>datakit2AwsS3_AwsS3tripdurationDMO1tripdurationHuetsxconfezOKV</members>
      <members>datakit2AwsS3_AwsS3usertypeDMO1usertypeZQJHbkFAeQOOHDX</members>
      <name>DataSrcDataModelFieldMap</name>
  </types>
  <types>
      <members>DLO1_1732213960766</members>
      <name>DataStreamTemplate</name>
  </types>
  <version>62.0</version>
</Package>
```

## 6. Retrieve the DevOps Data Kit Metadata

1. To retrieve the DevOps data kit metadata into the sandbox org, run the `sf project retrieve start --manifest manifest/package.xml` command.
   After this command completes, you see new project folders that contain the data kit metadata. Consider uploading the entire project to GitHub or any other source control system. This practice helps with version control, collaboration, and ensures that your project is backed up and accessible to your team.
2. > **Important:**  
   > Don't skip this step

   Unix users, execute these commands to delete any key qualifier files related to the project.

   ```bash
   cd force-app/main/default/objects
   find . -name 'KQ_*' -exec rm {} \;
   ```

   If you're a Windows user, search for key qualifier files in your project directory. Manually delete those files and their references from the project.

   ![Use Key Qualifier tag to remove files](https://developer.salesforce.com/docs/media/data-cloud-dev/DataCloud_DataKit_KQ_file.png)

## 7. Deploy the DevOps Data Kit Metadata to the Production Org

1. To start the deployment, run: `sf project deploy start --manifest package.xml.` See [project deploy start](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_project_commands_unified.htm).
2. To check the deployment status, click **Deployment History**.
   After the data kit deploys in the production org, you can see the data kit, including all of its data stream bundles, data models, and calculated insights.
   The metadata and process definitions from your sandbox org data kit are deployed in your production org.

## 8. Resolve Deployment Failures

Review this information to resolve any deployment failures.

**Missing FieldSrcTrgtRelationship Reference for DMO Relationship**

```
"DMO relationships require a FieldSrcTrgtRelationship that references this lookup field" Error
```

This error occurs during deployment when you try to deploy data model objects (DMOs) that have relationships defined, but the required `FieldSrcTrgtRelationship` metadata, which links the source and target fields of these relationships, is either missing or contains invalid references. Locate all XML files mentioned in the error within your SFDX project and manually delete those XML files. Then reattempt the deployment.

**Missing FieldSrcTrgtRelationship Metadata**

```
In field: DeveloperName - no FieldSrcTrgtRelationship named ssot_MarketJourneyActivity_MarketJourneyId_map_MarketJourney_Id_1741162207114 found
```

This error occurs when your deployment fails because a required `FieldSrcTrgtRelationship` definition can't be found.

To fix this, you must retrieve the missing `FieldSrcTrgtRelationship` files from your source org. Here are two ways that you can do it:

**Option 1: Retrieve specific relationships by using org browser**

1. In your Salesforce DX project, open the org browser.
2. Go to the Field Source Target Relationships folder.
3. Find and retrieve only the specific relationship files mentioned in the error message.
   ![Retrieve relationship files](https://developer.salesforce.com/docs/media/data-cloud-dev/DataCloud_DataKit_Lookup.png)

**Option 2: Retrieve relationships by using package.xml manifest file**

1. In your terminal, run the `sf project retrieve start --manifest manifest/package.xml` command to retrieve metadata.
2. Open your `package.xml` file and add the missing `FieldSrcTrgtRelationship` names within the `<types>` tag for `FieldSrcTrgtRelationship`.
   Example:

```console
<types>
  <members>ssot_MarketJourneyActivity_MarketJourneyId_map_MarketJourney_Id_1741162207114</members>
  <members>ssot_MarketJourneyActivity_MarketJourneyId_map_MarketJourney_Id_1741162207134</members>
  <name>FieldSrcTrgtRelationship</name>
</types>
```

3. If your project includes any key qualifier files related to these DMOs or relationships, make sure to delete them. <a name="step6"></a>
   [Refer to Step 6](#6-retrieve-the-devops-data-kit-metadata)

4. Now, you can reattempt the deployment of your data kit to your target org.

**Unable to Deploy Data Lake Object (DLO) Schema Changes**

```
Unable to update the DLO: <field_name_1>, <field_name_2>, <field_name_3>
```

This error occurs during data kit deployment when the target org contains fields that are missing from the source org's DLO. To resolve this problem, synchronize schemas between the source and target orgs before deploying.

> **Note:** Keep sandbox and production schemas synchronized before data kit deployments to prevent schema mismatch errors.

**Inactive Connectors After Deployment**

This error occurs when your deployment completes, but some of the deployed connectors are in an inactive state in the target (production) org. While connection configurations are replicated, the sensitive authorization data is not copied during a sandbox refresh or certain deployment types.

To resolve inactive connector issues, you must re-authorize them in the target (production) org.

1. In your production org, go to Data Cloud and click **Connectors**.
2. Identify connectors that show an Inactive status.
3. Reauthorize the inactive connectors.
4. Redeploy the data kit to ensure that all components are correctly linked and operational.

---

### See Also

- _Salesforce Help_: [Install and Configure DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup.htm)
- _Salesforce Help_: [Data 360 in a Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox.htm)
- _Salesforce Help_: [Deploy Data 360 Changes from a Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_deploy.htm)
- _Data 360 Connect REST API_: [Get data kit manifest](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Data-Kits/paths/~1ssot~1datakit~1%7BdataKitDevName%7D~1manifest/get)
- _Data 360 Connect REST API_: [Deploy data kit components](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Data-Kits/paths/~1ssot~1data-kits~1%7BdataKitDevName%7D/post)
- _Salesforce Help_: [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5)
- _Salesforce Help_: [Billing Considerations for Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_billing_considerations.htm&type=5)
