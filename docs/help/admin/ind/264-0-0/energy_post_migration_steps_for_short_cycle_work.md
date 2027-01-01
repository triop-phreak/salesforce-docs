---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22d0c84b0f1bfd8be7d9b7467ae8a1e5c3d42348d9a00518cd88e91905db94a9
title: Post Deployment Steps for Short Cycle Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_post_migration_steps_for_short_cycle_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_post_migration_steps_for_short_cycle_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9b84d29593f13ceea5ca5bbc40f1c4d53f465134c4410b82010e4dc45f98069
description: After downloading and deploying the Short Cycle Work static resources, complete these post-deployment steps.
products:
  - Energy and Utilities
release: "264"
---
# Post Deployment Steps for Short Cycle Work

After downloading and deploying the Short Cycle Work static resources, complete these post-deployment steps.

## Deploy Sample Data for Short Cycle Work

Deploy the sample data to test Short Cycle Work features.

1. Retrieve Apex classes from the source org and then deploy to the target org using the [EU\_SFS\_Flows\_SampleData.zip](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EU_SFS_Flows_SampleData.zip) file.
    1. Open VS Code.
    2. Ensure that you're using the latest version of SFDX and the org authorization plug in. Enter these commands in the VS Code terminal: sfdx update followed by sfdx plugins:install @salesforce/plugin-auth. Wait for the first command to complete before entering the second one.
    3. Create a project in VS Code. Press Ctrl+Shift+P (Windows) or Cmd+Shift+P (macOS) to open the command palette. Enter and select **SFDX: Create Project with Manifest**. Select **Standard**, then enter any project name you like.
    4. Unzip the components file locally into your force-app\\main\\default folder.
    5. Replace the contents of the package.xml file in the manifest folder with the contents of the package.xml file from the downloaded zip file.
    6. Authenticate your target org by selecting **SFDX: Authorize an Org** in the command palette.
    7. Deploy the components to your target org. Using the Explorer pane in VS Code, right-click on the force-app\\main\\default folder and select **SFDX: Deploy Source to Org**. The retrieved components are now available in your target org.
2. Execute the following Apex code in an anonymous window in Developer Console: `EUFlowCreateSampleData.createRecords()`.
    
    See [Executing Anonymous Apex Code](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_execute_anonymous.htm&type=5&language=en_US).

## Enable Work Plan Settings

Enable work plans and work steps in Field Service settings.

1. From Setup, in the Quick Find box, enter Work Plan, and then click **Work Plans**.
2. Select **Generate Work Plans and Work Steps from templates and selection rules**.
3. Save your changes.

## Add Work Type to Work Order Page

Add the Work Type field to the Work Order Page to provide reference data to Short Cycle Work Flows components.

1. From Setup, click **Object Manager**.
2. In the Quick Find box, enter Work Order , and then click **Work Order**.
3. Click **Page Layout**.
4. Click **Work Order Layout**.
5. From Fields, drag **Work Type** to the Information section of Work Order Detail.
6. Save your changes.