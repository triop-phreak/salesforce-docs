---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8bf06b21a75c26cd496a45653c69ea0006c0d128df13855102ef8f358966a9b
title: Authorize the Source or Production Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_setup_seed_repo_auth_source_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_seed_repo_auth_source_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f388e20d944e9837ac2e052d2129ab8cd761d3e863e945a1975c6b6aad5179b
description: In Salesforce Extensions for VS Code, connect the release (production) org or source org that contains the metadata that you want to add to the source control repository.
products:
  - Salesforce Platform
release: "264"
---
# Authorize the Source or Production Org

In Salesforce Extensions for VS Code, connect the release (production) org or source org that contains the metadata that you want to add to the source control repository.

Before you begin, [create a DevOps Center project](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_seed_repo_create_project.htm&release=264.0.0&type=5 "Create a project in DevOps Center, which creates a corresponding GitHub repository with the required Salesforce DX project structure.") with a corresponding GitHub source control repository.

1. In VS Code, at the bottom of the window, click **No Default Org Set**.
2. Click **SFDX: Authorize an Org**, then select the way to log in for the specific org.
    
    In most cases, the source org is your release (production) org. If so, select **Production**.
3. Enter an alias (nickname) for the org.
4. Log in with your credentials.

Next: [Create the manifest](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_seed_repo_generate_manifest.htm&release=264.0.0&type=5 "In Salesforce Extensions for VS Code, use Salesforce CLI to generate the manifest that contains the metadata types you want to retrieve from the production org.") (package.xml), then retrieve the org’s metadata to your local DX project folder.