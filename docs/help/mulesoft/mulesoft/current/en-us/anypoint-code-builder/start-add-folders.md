---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a4927fc791a314de9c25a7aea4e9e032ef71d96c633c97dde672bfc85abdba00
title: Adding Folders to Your Home Directory
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/start-add-folders.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/start-add-folders
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e106602051415545857746f01ed7aca8ec60568bdbb009d08ca1762750dc6bcb
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Adding Folders to Your Home Directory

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When you create a project, Anypoint Code Builder stores it in your home directory by default. You
can create other folders for your projects.

Don’t create the project within another project directory.

## Create a Project Folder

To create a local folder for your projects:

1.  Open the Command Palette.

    Show me how

    - Use the keyboard shortcuts:

      - Mac: Cmd+Shift+p

      - Windows: Ctrl+Shift+p

    - Select **View** > **Command Palette**.

2.  Select the following command:

    ```command
     File: Open Folder...
    ```

    ![Opening a folder from the Command Palette](/mulesoft/current/en-us/anypoint-code-builder/_images/file-open-folder-command.png)

3.  Use your local directory to create a new folder.

## Create a Project Folder from the Terminal

Use the terminal to create folders.

1.  Ensure that no projects are open.

2.  Open the Terminal window in the console:

    - Select **View** > **Terminal**.

    - Alternatively, press Ctrl and then press the backtick key (\`).

3.  Provide this command to create a folder:

    ```none
    mkdir <name-of-your-folder>
    ```

    Replace `<name-of-your-folder>` with a name of your choice for the directory.

## See Also

- [Working with Workspaces](https://docs.mulesoft.com/anypoint-code-builder/start-workspaces)

- [Importing Projects into Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/int-import-mule-project)
