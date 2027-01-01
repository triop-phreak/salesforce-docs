---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b6c4f13a68fb1c9af9237e0ed6a11c0f7bc721dbad6b8e9393fa991d9d1e1b1
title: Export and Deploy Data Between Orgs (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_migrate_between_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_migrate_between_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e147f811ac545983c8a2c7c3090d5961e8d799d42c68c8b4b1b59bd557188f6
description: For the managed package runtime, to export and deploy data from one org to another, use this process.
products:
  - Omnistudio
release: "264"
---
# Export and Deploy Data Between Orgs (Managed Package)

For the managed package runtime, to export and deploy data from one org to another, use this process.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Authorize with Salesforce CLI or create property files for each org.
    
    `build_source.properties` and `build_target.properties`.
2. Create a job file that identifies your project path and the queries for the data pack types to export.
    
    For example, to export Omnistudio data packs, create a job file like this:
    
    ```
    projectPath: vlocity
    queries:
      - OmniScript
      - IntegrationProcedure
      - DataRaptor
      - FlexCard
    ```
3. Run the export process.
    
    ```
    vlocity -sfdx.username source_org@vlocity.com -job Platform.yaml packExport 
    ```
    
    The first time that you deploy data to this org, settings are automatically deployed. The process can take up to 30 seconds. You must rerun the process if settings change.
4. Evaluate any errors that you encounter during export.
    
    Errors during export can cause errors during deployment. After errors are fixed, run this command to re-export any failed data:
    
    ```
    vlocity -sfdx.username source_org@vlocity.com -job Platform.yaml packRetry
    ```
    
    If your export process is interrupted due to connection issues, use this command to resume the export:
    
    ```
    vlocity -sfdx.username source_org@vlocity.com -job Platform.yaml packContinue
    ```
5. To check the exported data for potential issues, use this command:
    
    ```
    vlocity -sfdx.username source_org@vlocity.com -job Platform.yaml validateLocalData
    ```
    
    The command provides a summary of duplicate and missing global keys. Use the argument `--fixLocalGlobalKeys` to add missing keys and change duplicate keys.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note For best results, fix the data in the org.
6. To run the deployment, use this command:
    
    ```
    vlocity -sfdx.username target_org@vlocity.com -job Platform.yaml packDeploy
    ```
7. If you encounter any errors during the deployment, evaluate whether an error was addressed by later uploads of missing data.
    
    To retry the failed data packs, run this command:
    
    ```
    vlocity -sfdx.username target_org@vlocity.com -job Platform.yaml packRetry
    ```
    
    This command often fixes errors that result from issues in the order of deployment or Salesforce governor limits.
    
    Run this command until the error count stops going down after each run:
    
    ```
    packRetry
    ```