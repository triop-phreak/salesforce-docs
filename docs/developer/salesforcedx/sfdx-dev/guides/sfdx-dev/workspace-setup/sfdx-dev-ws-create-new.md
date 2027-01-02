---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67a1f61b2b683b97e2227eccc0e12c35bbd3072b0603e25d609165470e884b3e
title: Create a Salesforce DX Project
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/workspace-setup/sfdx-dev-ws-create-new.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-create-new.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 853df613511092f30b7cc4f08238a143c77dcc84adbae35b8e405595b6913e84
products:
  - Salesforce Platform
---

# Create a Salesforce DX Project

A Salesforce DX project has a specific structure and a configuration file that identifies the directory as a Salesforce DX project.

1.  Change to the directory where you want the DX project located.

2.  Create the DX project.

    ```nolang
    sf project generate --name MyProject
    ```

    If you don’t specify an output directory with the `--output-dir` flag, the project directory is created in the current location. You can also use the `--default-package-dir` flag to specify the default package directory to target when syncing source to and from the org. If you don’t indicate a default package directory, this command creates a default package directory, force-app.

    Use the `--template` flag to specify what your project initially looks like. Each template provides a complete directory structure that takes the guesswork out of where to put your source. If you choose `--template empty`, your project contains these sample configuration files to get you started.

    - .forceignore
    - config/project-scratch-def.json
    - sfdx-project.json
    - package.json
      If you choose `--template standard`, your project also contains these files that are especially helpful when using Salesforce Extensions for VS Code. If you don’t specify the `--template` flag, the `project generate` command uses the standard template.

    - .gitignore: Makes it easier to start using Git for version control.
    - .prettierrc and .prettierignore: Make it easier to start using Prettier to format your Aura components.
    - .vscode/extensions.json: Causes Visual Studio Code, when launched, to prompt you to install the recommended extensions for your project.
    - .vscode/launch.json: Configures Replay Debugger, making it more discoverable and easier to use.
    - .vscode/settings.json: By default, this file has one setting for excluding certain files and folders in searches and quick open. You can change this value or add other settings.
      If you choose `--template analytics`, you get all the helpful basic and VS Code files. But the default package directory contains fewer directories, such as for storing Analytics template bundles. /force-app/main/default/waveTemplates) and a few other metadata types, such as Apex classes and LWC components.

## Example

```nolang
sf project generate --name mywork --template standard

```

```nolang
sf project generate --name mywork --default-package-dir myapp-source
```

Next steps:

- (Optional) Register the namespace with the Dev Hub org.
- Configure the project (sfdx-project.json). If you use a namespace, update this file to include it.
- Create a scratch org definition that produces scratch orgs with the features you need for your project. The config directory of your new project contains a sample scratch org definition file (project-scratch-def.json).

**See Also**

- [Create a Salesforce DX Project from Existing Source](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-create-from-existing.md)
- [Salesforce DX Project Configuration](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-config.md)
- [Link a Namespace to a Dev Hub Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-reg-namespace.md)
- [Build Your Own Scratch Org Definition File](https://developer.salesforce.com/docs/platform/sfdx-dev/scratch-orgs/sfdx-dev-scratch-orgs-def-file.md)
- [How to Exclude Source When Syncing](https://developer.salesforce.com/docs/platform/sfdx-dev/scratch-orgs/sfdx-dev-exclude-source.md)
- [_VS Code Command_: SFDX: Create Project, SFDX: Create Project with Manifest](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/create-project.html)
