---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a353f3346261b0806ec65810a947918c076c9c9250e9a4b8365cec378c10d35
title: Add the Local DX Project Files to the GitHub Repository
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_setup_seed_repo_add_files_to_repo.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_seed_repo_add_files_to_repo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a0a1a811f1de6aad18efbd23e0c647067e32ffc52f19f5e9566595bbf203b49
description: In Salesforce Extensions for VS Code, add the files you retrieved from your org to the DevOps Center project’s GitHub repository. The GitHub repository has the same name as the DevOps Center project name. After you add the files to the source control repository, the process creates the main branch, which you’ll associate with your release environment. Other branches for pipeline stages are created when you build your pipeline in DevOps Center.
products:
  - Salesforce Platform
release: "264"
---
# Add the Local DX Project Files to the GitHub Repository

In Salesforce Extensions for VS Code, add the files you retrieved from your org to the DevOps Center project’s GitHub repository. The GitHub repository has the same name as the DevOps Center project name. After you add the files to the source control repository, the process creates the main branch, which you’ll associate with your release environment. Other branches for pipeline stages are created when you build your pipeline in DevOps Center.

Before you begin, [retrieve metadata from the production org to your local DX project](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_seed_repo_generate_manifest.htm&release=264.0.0&type=5 "In Salesforce Extensions for VS Code, use Salesforce CLI to generate the manifest that contains the metadata types you want to retrieve from the production org."). Use the same public GitHub account that you created for DevOps Center.

If your project contains fewer than 100 files, you can upload them directly in GitHub, then commit and merge them into the main branch. This method is straight-forward for small repositories. See [GitHub Docs: Adding a file to a repository](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).

If your project contains more than 100 files, use this method to populate the source control repository using the click-based Git functionality in VS Code. After you become comfortable using Git within VS Code, you can use this method for any number of files.

1. In VS Code, open the project, then click the Code Fork icon.
    
    ![Code Fork icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/vscode-click-code-fork.png)
2. Under Changes, see the metadata that you retrieved from your org.
    
    Each file is tagged as Untracked (U), which means that GitHub is now aware of it as a new file but it isn’t yet synched with the repository.
    
    ![Changes section shows untracked files that are available to commit.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/vscode-changes.png)
3. Click the **Changes** bar, then click **+** to stage all changes, which creates a snapshot of the files so you can commit them.
    
    ![Click the Changes bar, then click the plus sign to stage all changes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/vscode-stage-all-changes.png)
    
    VS Code denotes staged files with an A.
4. Enter a commit message (1), then click **Commit** (2), which commits and pushes the files to the main branch.
    
    ![Commit message says "seeding repo with prod org metadata" then the Commit button is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/vscode-commit-changes.png)
5. (Optional) If you modified the .gitignore or .forceignore files, click **Sync Changes** to push them to the main branch in the repository.
6. Go to GitHub to view your seeded project repository.
    
    In GitHub, find the repository, or click the Repository URL link from within DevOps Center. To see your files listed in the main branch, click the **Code** tab.
    
    ![In GitHub, the main branch is poulated with the org metadata. You can see the files under Code.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/github-seeded-repo.png)

You have successfully added files from your production org to a source control repository and created the main branch. When you build your release pipeline within DevOps Center, you create the rest of your branches when you define each pipeline stage.

Next: In DevOps Center, continue configuring your DevOps Center project. Then [add the release environment](https://help.salesforce.com/s/articleView?id=platform.devops_center_project_add_release_env.htm&release=264.0.0&type=5 "At a minimum, projects require a release environment (often your production org) and one developer environment. Be sure all team members are users in this environment if they require access to it to perform deployments to it from within DevOps Center.") (production org) and then build your release pipeline.