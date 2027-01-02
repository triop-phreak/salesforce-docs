---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cdc6c25af4bf20c07ee2b5b6d243bb3fb0ebec042452c34ea641f944b65c9f3
title: Detect Conflicts on Deploy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfvscode/guides/deploy-retrieve/detect-conflicts.md
canonical_url: https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/detect-conflicts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 033a6da1fefc7c38b381ce771dc9d4ab4b9aa77685fbb16b56943b44f1efe553
products:
  - Salesforce Platform
---
# Detect Conflicts on Deploy

When you deploy source to your default org, the operation could detect conflicts on deploy to help you avoid accidentally overwriting others’ changes in the org. The conflict detection feature can be turned on for any org that isn’t using source tracking, which is most non-scratch orgs such as sandboxes or dev orgs. This feature is always on for scratch orgs and source-tracked sandboxes.

A conflict occurs when the metadata file in the org was last modified more recently than the last successful deployment or retrieval of this file to your local project.
If conflicts are detected in your project manifest or files, you can cancel the deploy operation and view the differences between your local files and default org.

To view the files that caused conflicts, click the Org Differences icon in the Activity Bar or the **Show Conflicts** prompt from the dialog. The **Org Differences: Conflicts** view opens in the side bar and displays the list of files with conflicts. To inspect conflicts, click a file to open the diff editor and compare the remote file (to the left) with the local file (on the right). To edit a file, hover over the file name and click the open file icon.

You can also view the resource files with conflicts and the CLI command to overwrite the conflicts in the Output panel.

If conflicts aren’t detected, the deploy operation is completed.

## How it Works

You must enable the conflict detection feature to use it:

1. Select **File** > **Preferences** > **Settings** (Windows or Linux) or **Code** > **Preferences** > **Settings** (macOS).
2. Under Salesforce Core Configuration, select **Detect Conflicts At Sync**.

You can also enter conflict detection in the search box to find the feature and then enable it.

When enabled, conflict detection checks for potential conflicts for all Deploy commands executed from VS Code. Changes based on last sync date are compared for all files that exist both in the org and in the local project. Files that don’t exist in both aren’t considered in conflict. If conflicts are detected on deploy, you can choose to view them or override them to continue the deploy operation:

![Prompt for conflict detection](https://developer.salesforce.com/docs/platform/media/vscode/DetectConflict_prompt.png)

You can either select to override conflicts or cancel the operation and view the conflicts in the Org Differences view.

You can use Source Diff to detect conflicts in advance of any retrieve operation.

![Source Diff command](https://developer.salesforce.com/docs/platform/media/vscode/source_diff.png)

![Retrieve metadata flow](https://developer.salesforce.com/docs/platform/media/vscode/RetrieveMetadataFlow.gif)

