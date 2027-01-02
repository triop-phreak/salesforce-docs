---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19353ea559c20b6e93c4c5811172ad3270711fa0d5ffb56a7ccbcd804f589bda
title: Retrieve Source
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/codebuilder/guides/files/deploy-retrieve/codebuilder-retrieve.md
canonical_url: https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-retrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37d9db33bc257c23494a614ff151b50ee2fccb6e59f518b920d05d8f797e28a4
products:
  - Agentforce
---
# Retrieve Source

To retrieve metadata from the default org into your local project, use the **SFDX: Retrieve Source from Org** command. For non-source-tracked orgs, VS Code doesn’t automatically track changes to your org, so be sure to track the changes you retrieve in source control. Retrieving source from an org overwrites the local versions of the source files.

![Retrieve source from org](https://developer.salesforce.com/docs/platform/media/vscode/retrieve-source-from-org.png)

You can retrieve source for a manifest, source files, directories, or folders:

## Manifest

- In VS Code explorer or editor, right-click a manifest file and select **SFDX: Retrieve Source in Manifest from Org**.
- With a manifest file open in the editor, open the Command Palette and run **SFDX: Retrieve Source in Manifest from Org**.

## Source File or Directory

- In VS Code explorer, right-click a source file or a directory and select **SFDX: Retrieve Source from Org**.
- With a source file open in the editor, right-click in the editing pane and select **SFDX: Retrieve This Source from Org**.
- With a source file open in the editor, open the Command Palette and run **SFDX: Retrieve This Source from Org**.

When you select an item to retrieve source, only the existing nested items in the directory structure are retrieved. For example, if you retrieve source for the `classes` folder, the Apex classes that **currently exist in that directory** are retrieved. The command doesn’t retrieve all the Apex classes in the org; it updates only the classes that exist in the folder. To retrieve a new Apex class, add that class (or all Apex classes) to a `package.xml` file and retrieve the source using the manifest file. You could also use a terminal to run `sfdx force:source:retrieve --metadata ApexClass:YourApexClass`.

You can also use the Org Browser to retrieve source.

The project structure after you retrieve source:

```text
your-app
├── README.md
├── sfdx-project.json
├── .sfdx
├── .vscode
│   ├── extensions.json
│   └── settings.json
├── force-app
|   └── main
|       └── default
|           ├── aura
|           ├── classes
|           └── objects
└── manifest
    └── package.xml
```


## See Also

[Org Browser](https://developer.salesforce.com/docs/platform/code-builder/get-started/navigate-ui/codebuilder-org-browser.md)
