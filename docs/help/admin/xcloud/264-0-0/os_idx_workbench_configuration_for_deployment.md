---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 936ef6445d26965bea7a0d4ddbe50da7dc6b64c40b795438524486ce682d24ff
title: IDX Workbench Configuration for Deployment (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_idx_workbench_configuration_for_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_idx_workbench_configuration_for_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc887a02dfaef19c1fe1bf3a08955069219dcc03a2e5e7f8d669449cdc897773
description: For the managed package runtime, before you can deploy components, you must specify the source, the target, and the objects to be deployed. The source can be an org, a Project object in an org, a JSON file, the Vlocity Process Library, or a Git repository. The target can be an org or a Git repository.
products:
  - Omnistudio
release: "264"
---
# IDX Workbench Configuration for Deployment (Managed Package)

For the managed package runtime, before you can deploy components, you must specify the source, the target, and the objects to be deployed. The source can be an org, a Project object in an org, a JSON file, the Vlocity Process Library, or a Git repository. The target can be an org or a Git repository.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

You can also save to a JSON file when you deploy. See [Save Objects to a JSON File (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_save_objects_to_a_json_file.htm&release=264.0.0&type=5 "For the managed package runtime, instead of deploying objects to another org, you can save them to a data pack.").

- **[Configure for Deployment Between Orgs (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_between_orgs.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you must configure a source org and a target org. Both orgs should have the same Omnistudio runtime.
- **[Configure an Org Using a Community User Login (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_org_using_a_community_user_login.htm&release=264.0.0&type=5)**  
    For the managed package runtime, when you configure an org for running Test Procedures, you can specify a Salesforce Community and authenticate as a Community user. This is especially useful for running Test Procedures in which user access affects the results.
- **[Configure a Project Object (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_project_object.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after creating a Project object, configure the object.
- **[Configure for Deployment from a JSON File (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_from_a_json_file.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can specify a DataPack as a Source and deploy to either an org or a Git repository Target. The DataPack must include all the objects you want to deploy in a single JSON file.
- **[Configure for Deployment from the Salesforce Industries Process Library (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_from_the_salesforce_industries_process_library.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can deploy DataPacks from the Salesforce Industries Process Library to a Vlocity org.
- **[Configure for Deployment Between a Repository and an Org (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_between_a_repository_and_an_org.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can use a Git repository as a Source or Target in IDX Workbench, deploying DataPacks from the repository to a Vlocity org or the reverse.
- **[Give a Bitbucket Git Repository Access to IDX Workbench (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_give_a_bitbucket_git_repository_access_to_idx_workbench.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can give IDX Workbench access to a Bitbucket repository using a password.
- **[Create Additional Projects (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_additional_projects.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after you have created your first project, you can create additional projects.
- **[Switch Between Projects (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_switch_between_projects.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can switch from your current project to another existing project.
- **[Handle a Login Failed Message (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_handle_a_login_failed_message.htm&release=264.0.0&type=5)**  
    For the managed package runtime, if you refresh a Source or Target org and see a `Login Failed ... Please Login Again` message, you can fix the error.
- **[Use a .vlocityignore File to Exclude Objects (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_use_avlocityignore_file_to_exclude_objects.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can specify a list of object types and/or objects to ignore in all the projects that use the same repository.