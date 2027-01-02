---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d879a4fc4d4b0a0af9dbaca6add5499a0de2349211af2981f1c36b062b7af23
title: Use a Manifest File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/codebuilder/guides/files/deploy-retrieve/codebuilder-manifest-file.md
canonical_url: https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-manifest-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54cb4e8e7d68b8239a72688b69ebd24314175bed66e49e63527502f6a3031081
products:
  - Agentforce
---
# Use a Manifest File

If your sandbox isn’t source tracked, or you want to retrieve metadata that hasn’t changed, or you want to retrieve many changes, use a manifest (`package.xml`) file.

Use the manifest builder tool to create a new project with a given manifest. Also generate a manifest file for your project for a given a set of metadata components instead of editing the `package.xml` file manually.

## Manifest Builder

Automatically generate a manifest file for a given a set of metadata components instead of editing the `package.xml` file manually:

1.  In the Explorer view, right-click to select the components you want to use to generate the manifest.
2.  Run **SFDX: Generate Manifest File**
3.  Enter a unique name (without an xml extension) for the manifest file.

A new file is created and added to the manifest folder.

Use the new manifest file to deploy and retrieve source from the org using **SFDX: Deploy Source in Manifest to Org** or **SFDX: Retrieve Source in Manifest from Org** command.


## See Also

_Salesforce Extensions for Visual Studio Code_: [Create Project with Manifest](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/create-project.html#create-project-with-manifest)
