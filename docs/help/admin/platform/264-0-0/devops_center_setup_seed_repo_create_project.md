---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9a776dfd46a5d63f297a8d99bb1e89158c3774e49e1b09f90f627e3b55a8739
title: Create a DevOps Center Project Repository
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_setup_seed_repo_create_project.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_seed_repo_create_project.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08fc05a673d8f69c1bfafa489d09fc97ea7e8f55807be3f5395266245d8d4284
description: Create a project in DevOps Center, which creates a corresponding GitHub repository with the required Salesforce DX project structure.
products:
  - Salesforce Platform
release: "264"
---
# Create a DevOps Center Project Repository

Create a project in DevOps Center, which creates a corresponding GitHub repository with the required Salesforce DX project structure.

1. In DevOps Center, [create a DevOps Center project](https://help.salesforce.com/s/articleView?id=platform.devops_center_create_projects.htm&release=264.0.0&type=5 "Create a GitHub project to help you and your team manage changes for a particular application or customization.").
    
    Select **Create a repository for my project that uses the Salesforce DX project structure**.
2. To launch GitHub, click the **Repository URL** link.
    
    Under Code, decide how you’re going to clone the repo. Click the Code button dropdown menu, then copy the HTTPS or SSH command, depending on your company’s security requirements.
3. Open VS Code then click the Code Fork icon (1), then click **Clone Repository** (2).
    
    ![VS Code Source Control dialog that shows the Code Fork icon in the left navigation bar, and the Clone Repository button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/vscode-clone-repo.png)
    
    1. Paste the repository URL, then press **Enter**.
    2. Navigate to the desired location for the repository folder on your local file system, then click **Select as Repository Destination**.
    3. To view the files in VS Code Explorer, click **Open**.
4. Click the .gitignore file to open it in the editor.
    
    This file specifies which files and file types you don’t want to save in the repo. Later, you’re going to create a manifest file for seeding the repo. In most cases, you don’t need to keep this file. If you’d like to keep the file on your local file system but not store it in the repo, add package.xml to the .gitignore file, then save the file.
5. Click the .forceignore file to open it in the editor.
    
    This file specifies file and metadata types that you don’t want to deploy to or retrieve from your org. If you plan to add items to this file, we recommend doing it now so that all source control branches created in DevOps Center later contain the correct version of this file. See [Determine What Metadata Types to Ignore During Development](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_forceignore.htm&release=264.0.0&type=5 "Your Salesforce DX project repo contains a .forceignore file that determines what metadata and files to exclude when retrieving files from development environments and deploying changes to environments in your release pipeline.") for recommendations on which metadata types and files to ignore. Updating the file later can be cumbersome. Don’t forget to save the file.

If you update any files, VS Code denotes modified files with an M (1), and updates the badge for the Code Fork icon (2).

![The badge on the Code Fork icon indicates how many files have been modified.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/vscode-modified-files.png)

Next: [Authorize the org](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_seed_repo_auth_source_org.htm&release=264.0.0&type=5 "In Salesforce Extensions for VS Code, connect the release (production) org or source org that contains the metadata that you want to add to the source control repository.") that contains the metadata to add to the source control repository.