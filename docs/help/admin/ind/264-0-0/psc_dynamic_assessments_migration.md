---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2f08b6eaacce033c1fd8ace3be34efabcf2ae98f68d2c38117448297d871271
title: Dynamic Assessments Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_dynamic_assessments_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_dynamic_assessments_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a42344baf17575d05298d09e1381728f673884e7dafaf80e3bf954d4b6caff3
description: Use Metadata APIs to migrate your Dynamic Assessments from sandbox to production, or from one org to another. Reduce manual effort and avoid the need to recreate the Dynamic Assessment setup in each org.
products:
  - Public Sector
release: "264"
---
# Dynamic Assessments Migration

Use Metadata APIs to migrate your Dynamic Assessments from sandbox to production, or from one org to another. Reduce manual effort and avoid the need to recreate the Dynamic Assessment setup in each org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96074e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96074e62 ">To access Dynamic Assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96074e62 ">Dynamic Assessment Access permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96074e62 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96074e62 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Assign Permission Sets</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96074e62 ">To use Metadata API:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96074e62 ">
              <p>Modify Metadata Through Metadata API Functions</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify All
                Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96074e62 ">To configure import or export settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96074e62 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Here’s a list of the metadata types that retrieve and deploy metadata from the Dynamic Assessments components:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:54.15117719950434%">
          <col style="width:45.84882280049566%">
        </colgroup>
        <tbody>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Dynamic Assessments Component</strong>
            </td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Metadata Type</strong>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Action plan templates</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">ActionPlanTemplate</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;" dir="ltr">Assessment questions</p>
            </td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">AssessmentQuestion</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;" dir="ltr">Omniscripts: Omni processes and their linked omni assessment tasks</p>
            </td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omniscript</td>

          </tr>
        </tbody>
      </table>

## Requirements for Dynamic Assessments Migration

Before you migrate Dynamic Assessments, complete these prerequisites. You can use one of these Salesforce integrated tools to migrate the metadata: Salesforce CLI and Visual Source Code Extensions.

### General Considerations

- If you’re new to Salesforce Metadata APIs, review [Understanding Metadata APIs](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm).
- Make sure the manifest file includes the active version of all assessment questions from the omni assessment task associated with the omni process.
- See the considerations from the Usage Type section in [Omniscript](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/meta_omniscript.htm).
- To migrate updates to an action plan template that was migrated earlier, clone the action plan template, change it, and then migrate it.
- To migrate a read-only or published action plan template that was created in a Winter '25 or earlier org, you must re-create it first. If you don’t, the migrated template will not include the link to the associated omni assessment task, causing Dynamic Assessments to fail.

### Prerequisites for Source and Target Orgs

- For an admin user to migrate Dynamic Assessments, assign the Dynamic Assessment Access permission set.
- For a standard user to migrate Dynamic Assessments, complete these tasks:
    - In the Dynamic Assessment Access permission set, enable the **Migrate Dynamic Assessments Data** system permission, and assign the permission set to the user.
        
        ![System Permissions in Dynamic Assessment Access permission set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_da_migration_permissions.png)
        
        See [View and Assign Permission Sets](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&type=5&language=en_US).
    - On the standard user profile, enable these permissions:
        
        - Modify Metadata Through Metadata API Functions
        - View Setup and Configuration
        - Customize Application
        
        See [Set Up User Profiles](https://help.salesforce.com/s/articleView?id=ind.psc_create_profiles.htm&type=5&language=en_US).
- Enable Omnistudio Metadata API support.
    1. In Setup, find and select **Omnistudio Settings**.
    2. Turn on Omnistudio Metadata.
- Enable Discovery Framework metadata APIs to retrieve and deploy assessment questions, assessment question versions, and assessment question sets.
    1. From Setup, in the Quick Find box, enter Discovery Framework, and then under Discovery Framework, select **General Settings**.
    2. Turn on Import or Export.
- Install and configure the migration tool that you want to use: Salesforce CLI or Visual Studio Code. See the documentation links for these Migration Features in [Replacement Tools for Workbench](https://help.salesforce.com/s/articleView?id=platform.replacement_workbench_tools.htm&type=5&language=en_US):
    - Migration > Deploy
    - Migration > Retrieve
- Log in and authenticate the source and target orgs. See [Salesforce DX Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.252.0.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm).

### Prepare the Source Org

- Make sure that Dynamic Assessments is set up. Complete topics from [Dynamic Assessments Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_dynamic_assessments_prerequisites.htm&type=5&language=en_US#psc_dynamic_assessments_prerequisites) to [Create an Action Plan Template for a Dynamic Assessment](https://help.salesforce.com/s/articleView?id=ind.psc_action_plan_template_dynamic_assessments.htm&language=en_US&type=5).
- Create a Salesforce DX project. Make sure that you save the manifest file in this DX project directory.
    
    Here's a sample SF CLI command to create a DX project called `my-dx-project`:
    
    `sf project generate --name my-dx-project`

### Prepare the Target Org

See [Dynamic Assessments Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_dynamic_assessments_prerequisites.htm&language=en_US).

### Prepare the Manifest File

Create a package.xml manifest file on your local file system. Then, save the manifest file in the Salesforce DX project directory in your source org.

You can migrate all or specific records of Dynamic Assessments from the source org. For specific records, copy the Unique Name values of the specific records of these objects and add them to the manifest file:

- Action plan template
- Assessment question
- Omni process associated with the Omniscript

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Make sure the manifest file includes the active version of all assessment questions from the omni assessment task associated with the omni process. Otherwise, migration fails.

Here are a couple of sample manifest files.

Sample manifest file 1: Retrieves all action plan templates, assessment questions, and Omniscripts

`<?xml version="1.0" encoding="UTF-8"?> <Package xmlns="http://soap.sforce.com/2006/04/metadata"> <types> <members>*</members> <name>ActionPlanTemplate</name> </types> <types> <members>*</members> <name>AssessmentQuestion</name> </types> <types> <members>*</members> <name>OmniScript</name> </types> <version>63.0</version> </Package>`

Sample manifest file 2: Retrieves specified action plan template, assessment question, and Omniscript

`<?xml version="1.0" encoding="UTF-8"?> <Package  xmlns="http://soap.sforce.com/2006/04/metadata"> <types>         <members>FireSafetyAPT_04f26088_a293_11ef_a2f9_b342e7b5849f</members> <name>ActionPlanTemplate</name> </types> <types> <members>FireSafetyBasic</members> <name>AssessmentQuestion</name> </types> <types> <members>FireSafetyOSD_FireSafetyOSD_English_1</members> <name>OmniScript</name> </types> <version>63.0</version> </Package>`

See [Sample package.xml Manifest Files](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/manifest_samples.htm).

#### See Also

- [Enable Omnistudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5&language=en_US)
- [Import Questions](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_questions_import.htm&language=en_US)

## Use Metadata APIs to Migrate Dynamic Assessments

Retrieve the Dynamic Assessments metadata from the source org by using the manifest file. Then, deploy the metadata to the target org.

1. Retrieve the Dynamic Assessments metadata from the source org.
    
    Sample command:
    
    `sf project retrieve start --manifest ./manifest/package.xml --target-org MySourceOrg           --output-dir ./metadata`
    
    Here, the metadata retrieved from the manifest file, package.xml, is saved in the metadata directory.
2. Deploy the Dynamic Assessments metadata to the target org.
    
    Sample command:
    
    `sf project deploy start --source-dir ./metadata --target-org MyTargetOrg --wait 10`
    
    Here, metadata specifies the directory that contains the manifest file to be deployed. Also, `—wait 10` indicates that the command waits for 10 minutes to finish before timing out.

See [Salesforce CLI Command Reference: sf Project commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_project_commands_unified.htm#cli_reference_project_commands_unified).

In the target org, clone and publish the migrated action plan templates. Your users can now use these action plan templates to create action plans.

#### See Also

- [Clone Action Plan Templates](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_clone_templates.htm&language=en_US)
- [Create an Action Plan for an Assessment](https://help.salesforce.com/s/articleView?id=ind.psc_action_plan_dynamic_assessment.htm&language=en_US)