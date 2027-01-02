---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c05b34394bccba64908a737113fdb02b0ef21906a3e36598811e5f89ffa87d86
title: Deploy Source
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/codebuilder/guides/files/deploy-retrieve/codebuilder-deploy.md
canonical_url: https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-deploy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a41763108a3b5183ba40c91d2f196566ed67a79b36b40df585828df08788e323
products:
  - Agentforce
---
# Deploy Source

To deploy metadata from your local project to your default org, use the **SFDX: Deploy Source to Org** command. When you deploy the code changes, the local version of the source files overwrites the metadata in your org.

![Deploy source to org](https://developer.salesforce.com/docs/platform/media/vscode/deploy-source-to-org.png)

You can deploy source of a manifest, source files, directories, or folders:

## Manifest

- In VS Code explorer or editor, right-click a manifest file and select **SFDX: Deploy Source in Manifest in Org**.
- With a manifest file open in the editor, open the Command Palette and run **SFDX: Deploy Source in Manifest in Org**.

## Source File or Directory

- In VS Code explorer, right-click single or multi-selected source files or directories and select **SFDX: Deploy Source to Org**.
- With a source file open in the editor, right-click in the editing pane and select **SFDX: Deploy This Source File to Org**.
- With a source file open in the editor, open the Command Palette and run **SFDX: Deploy This Source File to Org**.


## See Also

- [Detect Conflicts on Deploy](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-detect-conflicts.md)
- _Video_: [Setting Up Your Development Workflow with Agentforce Vibes IDE](https://www.youtube.com/watch?v=RquIDBUsYno&list=PLgIMQe2PKPSKH5yWT57DSNVWjnD2CqA9j&index=3)
