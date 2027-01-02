---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8223543c14c3d6286753257b16413c663209d8ee91f7c718a732c9557678bbfd
title: Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/develop/sfdx-dev-develop.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61b2b518dae3459deffb28972575ef777a641f3612e0bd89c136cd09cd4b4f95
products:
  - Salesforce Platform
---

# Development

After you import some test data, you’ve completed the process of setting up your project. Now, you’re ready to start the development process.

## Create Source Files from the CLI

To add source files from the CLI, make sure that you’re working in an appropriate directory. For example, if your package directory is called force-app, create Apex classes in force-app/main/default/classes. You can organize your source as you want underneath each package directory except for documents, custom objects, and custom object translations.

As of API version 45.0, you can build Lightning components using two programming models: Lightning Web Components and Aura Components. To organize your components’ source files, your Aura components must be in the aura directory. Your Lightning web components must be in the lwc directory.

Execute one of these commands.

- `apex generate class`
- `apex generate trigger`
- `cmdt generate object`
- `cmdt generate field`
- `cmdt generate record`
- `cmdt generate records`
- `cmdt generate fromorg`
- `lightning generate app`
- `lightning generate component`
- `lightning generate event`
- `lightning generate interface`
- `lightning generate test`
- `schema generate sobject`
- `schema generate field`
- `schema generate platformevent`
- `schema generate tab`
- `static-resource generate`
- `visualforce generate component`
- `visualforce generate page`

Many of the commands have these two helpful optional flags:

| Flag                 | Description                                                                                                                                                                                                                                                                                                                                        |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `-d`, `--output-dir` | The directory for saving the created files. If you don’t indicate a directory, your source is added to the current folder. To add the source to an existing directory, indicate the absolute or relative path. If you don’t indicate an absolute or a relative path and the directory doesn’t exist, Salesforce CLI attempts to create it for you. |
| `-t`, `--template`   | Template used for the file creation.                                                                                                                                                                                                                                                                                                               |

**tip:** If you want to know more information about a command, run it with the `--help` flag. For example, `sf apex generate class --help`.

## Edit Source Files

Use your favorite code editor to edit Apex classes, Visualforce pages and components, Lightning web components, and Aura components in your project. You can also make edits in the Setup UI of your org and then use `project retrieve start` to retrieve those changes to your project. For Lightning pages (FlexiPage files) that are already in your org, use the shortcut to open Lightning App Builder in a scratch org from your default browser. Lightning Pages are stored in the flexipages directory.

To edit a FlexiPage in your default browser—for example, to edit the Property_Record_Page source—execute this command from the flexipages directory.

```nolang
sf org open --source-file Property_Record_Page.flexipage-meta.xml
```

If you want to generate a URL that loads the .flexipage-meta.xml file in Lightning App Builder but doesn’t launch your browser, use the `--url-only | -r` flag.

```nolang
sf org open --source-file Property_Record_Page.flexipage-meta.xml --url-only
```

- **[Develop Against Any Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-any-org.md)**


    After developing against scratch or sandbox orgs that have source tracking enabled, you eventually test and validate your changes in a non-source-tracked org.

- **[Assign a Permission Set](https://developer.salesforce.com/docs/platform/sfdx-dev/scratch-orgs/sfdx-dev-assign-permset.md)**


    After creating your scratch org and deploying the source, you must sometimes give your users access to your application, especially if your app contains custom objects.

- **[Create Lightning Apps and Aura Components](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-create-lightning.md)**


    You can use Salesforce CLI to create Lightning apps and Aura components in your local Salesforce DX project. The generated files live in an `aura` directory in a package directory of your project.

- **[Create Lightning Web Components](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-create-lwc.md)**


    You can use Salesforce CLI to create Lightning web components in your local Salesforce DX project. The generated files live in a `lwc` directory in a package directory of your project.

- **[Create an Apex Class](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-create-apex.md)**


    You can use Salesforce CLI to create Apex classes in your local Salesforce DX project. The generated class files live in a `classes` directory in a package directory of your project.

- **[Create an Apex Trigger](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-create-trigger.md)**


    Use Apex triggers to perform custom actions before or after a change to a Salesforce record, such as an insertion, update, or deletion. You can use Salesforce CLI to create Apex triggers in your local Salesforce DX project. The generated files live in a `triggers` directory in a package directory of your project.

- **[Create a Custom Object](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-create-sobject.md)**


    You can use Salesforce CLI to generate the metadata files for new custom objects in your local Salesforce DX project.

- **[Execute Anonymous Apex](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-apex-run-anon.md)**


    You can execute an anonymous block of Apex code in an org with the `apex run` Salesforce CLI command.

- **[Run Apex Tests](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-testing.md)**


    When you’re ready to test changes to your source code, you can run Apex tests in an org using Salesforce CLI on the command line. You can also run Apex tests from Salesforce Extensions for VS Code or from within third-party continuous integration tools, such as Jenkins or CircleCI.

**See Also**

- [_Salesforce CLI Command Reference_](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference.html)
