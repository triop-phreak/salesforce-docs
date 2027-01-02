---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcdbc06184739d15577ed66267045acfb5d67d34c411ff0c8d0b40624302e98e
title: Create Projects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/codebuilder/guides/files/create-projects/codebuilder-create-projects.md
canonical_url: https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-create-projects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65eca5def4ae50c9eead8490126584f315e263b7fd552682ab2c7a5e920dd43d
products:
  - Agentforce
---
# Create Projects

When you launch Agentforce Vibes IDE, there's an empty Salesforce DX project to help you get started. You can also create projects in the Command Palette. Agentforce Vibes IDE allows you to manage multiple projects in the same environment.

For more information about DX projects, see [Salesforce DX Project Structure and Source Format](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_source_file_format.htm) in the _Salesforce DX Developer Guide_.

## Create a Project

1. Open the Command Palette (⇧⌘P) and enter **SFDX: Create Project**.
2. Press **Enter** to use a standard project template.
3. Add a project name and press **Enter**.
4. Enter `/home/codebuilder/` for the project path and click **OK**.

The new project is now available in the Project Explorer.

## Manage Multiple Projects

1. Open the Command Palette (⇧⌘P) and enter **SFDX: Create Project**.
2. Press **Enter** to use a standard project template.
3. Use `my-project-1` for the project name and press **Enter**.
4. Enter `/home/codebuilder/` for the project path and click **OK**.
5. Create a second `my-project-2` project by repeating the earlier steps.
6. To reopen `my-project-1`, click the hamburger icon (![hamburger icon](https://developer.salesforce.com/media/codebuilder/icon_hamburger.png)) in the Activity Bar and click **File > Open Folder**.
7. Select the `my-project-1` folder.
