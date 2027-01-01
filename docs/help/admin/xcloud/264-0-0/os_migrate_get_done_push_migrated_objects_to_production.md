---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b9df0327237835d8362ec7c13eba5db30a4e4d950cca0b4de806433ac3f58ce
title: Deploy Migrated Omnistudio Components to Another Environment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_migrate_get_done_push_migrated_objects_to_production.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_get_done_push_migrated_objects_to_production.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 504fb18d7bd5338fae6bc2c440e4c019fd7570743d8f1fa2291034318113fe31
description: ̄After you test all your migrated content in a sandbox, use Visual Studio Code (VS Code) to push the content to the next environment in your migration plan. Deployment can be challenging if dependencies are not fully understood. We recommend thoroughly analyzing your entire implementation and carefully defining components in the package.xml file to make sure that no dependencies are overlooked.
products:
  - Omnistudio
release: "264"
---
# Deploy Migrated Omnistudio Components to Another Environment

̄After you test all your migrated content in a sandbox, use Visual Studio Code (VS Code) to push the content to the next environment in your migration plan. Deployment can be challenging if dependencies are not fully understood. We recommend thoroughly analyzing your entire implementation and carefully defining components in the package.xml file to make sure that no dependencies are overlooked.

1. Use VS Code to create a Salesforce DX project.
    
    See [Salesforce Extensions for Visual Studio Code | Create Project](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/create-project.html).
2. Log in to your source org by running the `sf org login web` CLI command in the integrated VS Code terminal.
    
    If necessary, use the `--instance-url` flag to specify your org’s instance URL.
3. Define package.xml.
    1. Include all Salesforce components that you updated in previous migration steps.
    2. After the Salesforce components, include Omnistudio components in the sequence `OmniDataTransform`, `OmniIntegrationProcedure`, `OmniScript`, `OmniUiCard`.
4. In VS Code, right-click the package you defined in step 3 and select **SFDX: Retrieve This Source from Org**.
    
    ![VS Code menu with selection package.xml and submenu selection SFDX: Retrieve This Source from Org](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/deployment_vscode_retrieve.png)
5. Log in to your target org.
6. Right-click the package you defined in step 3 and select **SFDX: Deploy Source in Manifest to Org**.
    
    ![VS Code menu with selection package.xml and submenu selection SFDX: Deploy Source in Manifest to Org](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/deployment_vscode_deploy.png)

Follow the troubleshooting steps to resolve these errors:

- Error: `Couldn’t find dependent component`
    
    Description: Errors about a missing component can occur. For example:
    
    ```
    Error AccountServicing_UpdateContactMethods_English_1
    Couldn’t find dependent components: {"INTEGRATION_PROCEDURE":[],"DATARAPTOR":["AccountUpdate_post"],"OMNISCRIPT":[]}
    ```
    
    Workaround: Check the source environment for the dependent component named in the error, and resolve the dependency.
- Error: `Required fields are missing (Dependent custom classes are missing)`
    
    Description: Errors about missing dependent custom classes occur when a custom class dependent on the Omnistudio Data Mapper component is missing. For example:
    
    ```
    Starting SFDX: Deploy This Source to Org === 
                            
                          Deploy Errors PROJECT PATH ERRORS === 
          
                          force-app/main/default/omniDataTransforms/LwcCustomTransform_1.rpt-meta.xml Required fields are missing: [OmniDataTransformationId]
    ```
    
    Workaround: Make sure that all Data Mapper dependencies are deployed. In the target org, check the custom Apex class or sObject used in the Data Mapper. Next, in the source org, open the Data Mapper mentioned in the error and deploy the class or object to your target org. Then deploy the Data Mapper.

Next step: After you deploy and resolve all errors, test each of your business workflows in the target environment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note After migration, the URLs to launch an Omniscript in the managed package runtime don't work. Use the URLs to launch an Omniscript in standard runtime. See [How to Launch Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_how_to_launch_19862.htm&language=en_US) .