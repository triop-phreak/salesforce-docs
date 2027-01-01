---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d954d4c3c8043c743096e9e11ddc8280355701dbdf31b12fae9b259369f31806
title: (Optional) Seed a Source Control Repository with Org Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_setup_seed_repo.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_seed_repo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f306cf239b228b17249279327fa3f536d2b9ec09a7549b00859eac3c8ee85c26
description: If you’re currently using change sets to move changes to environments in your release pipeline, it’s likely that you don’t have a source control repository that contains your production org’s metadata. Although you can approach this task in any number of ways, this method uses the Salesforce (Developer Experience) DX tools that many of you’re already familiar with. However, those of you who don’t have any experience using DX developer tools can easily follow along.
products:
  - Salesforce Platform
release: "264"
---
# (Optional) Seed a Source Control Repository with Org Metadata

If you’re currently using change sets to move changes to environments in your release pipeline, it’s likely that you don’t have a source control repository that contains your production org’s metadata. Although you can approach this task in any number of ways, this method uses the Salesforce (Developer Experience) DX tools that many of you’re already familiar with. However, those of you who don’t have any experience using DX developer tools can easily follow along.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_note.png)

Note If you already use source control and have your source control system repositories set up, you can skip this task.

Before you begin, install DevOps Center and the required developer tools. These steps were developed and tested using a GitHub repo.

- [Install DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_install.htm&type=5&language=en_US).
- [Install Salesforce Extension for VS Code, Salesforce CLI, and Java Platform, Standard Edition Development Kit](https://developer.salesforce.com/tools/vscode/en/vscode-desktop/install).
- [Install Git](https://git-scm.com/download).

After you create the DevOps Center project repository, you'll retrieve your metadata from a source org and then add those files to the repository. From now on, the source control repository’s main branch now becomes your source of truth for all your metadata and changes.

This method assumes:

- You have limited experience with Salesforce DX developer tools.
- You don’t currently use source control.
- You want to retrieve all (or most) your metadata from a source org, such as your release environment, to seed the source control repo.
- You haven’t customized the user interface or Git functionality in VS Code.

After you complete the tasks to seed the repo, you have a source control repository with a main branch. Continue configuring DevOps Center, then add environments and build your release pipeline, which creates the associated pipeline stage branches.

1. **[Create a DevOps Center Project Repository](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_seed_repo_create_project.htm&release=264.0.0&type=5)**  
    Create a project in DevOps Center, which creates a corresponding GitHub repository with the required Salesforce DX project structure.
2. **[Authorize the Source or Production Org](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_seed_repo_auth_source_org.htm&release=264.0.0&type=5)**  
    In Salesforce Extensions for VS Code, connect the release (production) org or source org that contains the metadata that you want to add to the source control repository.
3. **[Generate a Manifest and Retrieve Metadata From the Org](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_seed_repo_generate_manifest.htm&release=264.0.0&type=5)**  
    In Salesforce Extensions for VS Code, use Salesforce CLI to generate the manifest that contains the metadata types you want to retrieve from the production org.
4. **[Add the Local DX Project Files to the GitHub Repository](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_seed_repo_add_files_to_repo.htm&release=264.0.0&type=5)**  
    In Salesforce Extensions for VS Code, add the files you retrieved from your org to the DevOps Center project’s GitHub repository. The GitHub repository has the same name as the DevOps Center project name. After you add the files to the source control repository, the process creates the main branch, which you’ll associate with your release environment. Other branches for pipeline stages are created when you build your pipeline in DevOps Center.