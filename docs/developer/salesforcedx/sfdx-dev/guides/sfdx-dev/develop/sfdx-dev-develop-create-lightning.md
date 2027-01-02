---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c079345226fe0e99804851bc44d8cbec84c410981e8e26d96d6d6f5846874e37
title: Create Lightning Apps and Aura Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/develop/sfdx-dev-develop-create-lightning.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-create-lightning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65ad3a4904474dcbd611471f8ce428c97a026e96c8016753f4450c2e4f091c28
products:
  - Salesforce Platform
---

# Create Lightning Apps and Aura Components

You can use Salesforce CLI to create Lightning apps and Aura components in your local Salesforce DX project. The generated files live in an `aura` directory in a package directory of your project.

1.  Open a terminal (macOS and Linux) or command prompt Windows and change to your Salesforce DX project directory.

2.  Create the aura directory in the location you want to generate the Lightning app and Aura components. For example, if you want to generate them in the default package directory, create the `force-app/main/default/aura` directory if it doesn’t exist.

3.  Create a Lightning app or an Aura component; specify the app or component name with the `--name` flag and the `aura` directory with the `--output-dir` flag.

    ```nolang
    sf lightning generate app --name myApp --output-dir force-app/main/default/aura
    ```

    ```nolang
    sf lightning generate component --type aura --name myAuraComponent --output-dir force-app/main/default/aura
    ```

Use the `project deploy start` command to deploy the new Lightning app and Aura component to your org.

```nolang
sf project deploy start --metadata AuraDefinitionBundle:myApp --metadata AuraDefinitionBundle:myAuraComponent
```

**See Also**

- [_VS Code Command_: SFDX: Create Aura App|Component|Event|Interface](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/aura-writing.html)
- [Create Lightning Web Components](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-create-lwc.md)
