---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddb0ef9d8d5b4de1467a109a22cea559b51b77d2f41e027e195020b13cb6ca72
title: Other Job File Settings (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_other_job_file_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_other_job_file_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c01ac07454b84a48ea320c6b6b770074d3afc867f89ac340937cf9f839beb05
description: For the managed package runtime, the job file has a number of additional runtime settings that you can use to define your project and to run exports and deployments run. Modify the default settings only to account for unique issues in your org.
products:
  - Omnistudio
release: "264"
---
# Other Job File Settings (Managed Package)

For the managed package runtime, the job file has a number of additional runtime settings that you can use to define your project and to run exports and deployments run. Modify the default settings only to account for unique issues in your org.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Basic

This example shows the basic structure of a job file: the relative path to the project and the relative path to the data pack directory.

```
projectPath: ../my-project # Where the project will be contained. Use . for the current folder. 
                           # The path is always relative to where you’re running the command, 
                           # not this yaml file.

expansionPath: datapack-expanded # The path relative to the projectPath to insert 
                                 # the expanded files. This is also known as the data pack  
                                 # directory in this documentation.
```

## Export

Exports can be set up as a series of queries or a manifest.

## Export by Queries

Queries support full SOQL to get an Id for each data pack type. You can have any number of queries in your export. SOQL Queries can use `%vlocity_namespace%__` to be namespace independent or the namespace of your managed package can be used.

```
queries:
  - DataRaptor
  - Vlocitydata packType: VlocityUITemplate
    query: Select Id from %vlocity_namespace%__VlocityUITemplate__c where Name LIKE 'campaign%'
```

Export by predefined queries is the recommended approach for defining your project. You can mix the predefined and explicit queries as shown.

## Export Results

This tool writes the results of the export to the local folders at the `expansionPath`. Additional post processing makes the results as version control friendly as possible.

You can create an export build file as a single file with all of the exported data pack data with no post processing.

```
exportBuildFile: AllDataPacksExported.json
```

You can't import this file into a Salesforce org through the data packs API, but you can use it to see the full raw output from a Salesforce org. Instead, use the BuildFile task to create an import file.

## BuildFile

This setting specifies a file to create from the data pack directory. You can then upload it in a Salesforce org.

```
buildFile: ProductInfoPhase3.json
```

## Anonymous Apex

You don't need to change these settings unless you want to change the default behavior. The templates and Flexcards are deactivated before deployment, and products have their attribute JSON generated after deployment.

Anonymous apex runs before and after a job-by-job type and before each step of a deployment. Available types are Import, Export, Deploy, BuildFile, and ExpandFile. Apex files are in vlocity\_build/apex. You can include multiple Apex files with `//include FileName.cls;` in your .cls file.

```
preJobApex:
  Deploy: DeactivateTemplatesAndLayouts.cls 
```

With this default setting, the Apex Code in DeativateTemplatesAndLayouts.cls runs before deployment. It deactivates the templates and layouts (Flexcards) associated with the deployment.

#### See Also

- [Anonymous Apex and JavaScript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_anonymous_apex_javascript.htm&release=264.0.0&type=5 "For the managed package runtime, review considerations and guidelines for using the Omnistudio Build Tool with Anonymous Apex and JavaScript.")