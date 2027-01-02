---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92a7affd6ff0c1ae2313e8340b81733c5c7078926801b2eb6756cdece1e66c7b
title: Create a Salesforce DX Project from Existing Source
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/workspace-setup/sfdx-dev-ws-create-from-existing.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-create-from-existing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92909c5321c0493badc1d80edf5416dc3002cc161cbe6d557f059e1811db70c2
products:
  - Salesforce Platform
---

# Create a Salesforce DX Project from Existing Source

If you’re a Salesforce developer, partner, or ISV, you likely have existing source in a managed package in your packaging org or application source in your sandbox or production org. Before you begin using Salesforce DX, retrieve the existing source into a Salesforce DX project.

1.  Create a Salesforce DX project.

    ```nolang
    sf project generate --name MyProject
    ```

2.  Change to the project directory.

    ```nolang
    cd MyProject
    ```

3.  Retrieve your source by running the `project retrieve start` command. The location and format of your current source determine the command flags you must use.

    | Format and Location of Current Source                                                                                       | Command To Retrieve Your Source                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
    | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | You’re a partner who has your source already defined as a managed package in your packaging org.                            | `sf project retrieve start --package-name <package-name> --target-org <sourceOrg-username-or-alias>`. The `--target-org` flag specifies the username or alias for the source org (such as a packaging org) from which you’re retrieving the source. The `--package-name` flag specifies the package name; if the name contains a space, enclose it in double quotes. By default, the command creates a package directory, with the same name as your package, in the DX project directory. The command then retrieves the source from your package and organizes it in the new directory using the standard DX source format structure. Use the `--output-dir` to specify a different directory; the command creates the directory if it doesn’t exist. |
    | You have a manifest file, typically called package.xml, that defines your unpackaged source in a sandbox or production org. | `sf project retrieve start --manifest <manifest-file> --target-org <sourceOrg-username-or-alias>`. The `--target-org` flag specifies the username or alias for the org (such as a sandbox or production) from which you’re retrieving the source. The `--manifest` flag indicates the path to the manifest file, typically called `package.xml`. By default, the command retrieves the source into the existing `force-app` package directory of your DX project. Use the `--output-dir` to specify a different directory; the command creates the directory if it doesn’t exist.                                                                                                                                                                       |

    **tip:** If you already have a repo that follows the directory structure created from a Metadata API retrieve, then your source files in the repo are in metadata format. You can convert these files into source format and include them in your Salesforce DX project. See [Convert Files in Metadata Format to Source Format](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-convert-mdapi.md) for details.

4.  If the retrieve created a package directory in your project, add it to your sfdx-project.json file.

Do you have source in a sandbox or production org, but you don’t have a manifest file (package.xml) for retrieving it to your project? Use the `project generate manifest` CLI command to create one. For example, this command generates a manifest from the metadata components in the org with the alias `prod-org`.

```nolang
sf project generate manifest --from-org prod-org
```

See the command help for more examples and information.

```nolang
sf project generate manifest --help
```

You can also refer to [Sample package.xml Manifest Files](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/manifest_samples.htm) in the _Metadata API Developer Guide_.

**See Also**

- [Create a Salesforce DX Project](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-create-new.md)
- [Salesforce DX Project Structure and Source Format](https://developer.salesforce.com/docs/platform/sfdx-dev/scratch-orgs/sfdx-dev-source-file-format.md)
- [Salesforce DX Project Configuration](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-config.md)
- [Convert Files in Metadata Format to Source Format](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-convert-mdapi.md)
- [_VS Code Command_: SFDX: Create Project, SFDX: Create Project with Manifest](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/create-project.html)
