---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5c6ed196eb5aece52adc3428b631546e2f7b454b4d49525ef5db412d16771e8
title: Create Lightning Web Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/develop/sfdx-dev-develop-create-lwc.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-create-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 208100ad72f48d004d811a7623738294ab7cec8323325afaeb9a45c78aa42800
products:
  - Salesforce Platform
---

# Create Lightning Web Components

You can use Salesforce CLI to create Lightning web components in your local Salesforce DX project. The generated files live in a `lwc` directory in a package directory of your project.

**note:** Want to develop your Lightning web components in a real-time preview of your Lightning app or Experience Cloud site? Try [the new Local Dev experience](https://developer.salesforce.com/docs/platform/lwc/guide/get-started-test-components.html), which lets you iterate faster on your components without deploying code or manually refreshing the preview.

1.  Open a terminal (macOS and Linux) or command prompt Windows and change to your Salesforce DX project directory.

2.  Create the lwc directory in the location you want to generate the Lightning app and Aura components. For example, if you want to generate them in the default package directory, create the `force-app/main/default/aura` directory if it doesn’t exist.

3.  Create the Lightning web component; specify the component name with the `--name` flag and the `lwc` directory with the `--output-dir` flag.

    ```nolang
    sf lightning generate component --type lwc --name myLightningWebComponent --output-dir force-app/main/default/lwc
    ```

Use the `project deploy start` command to deploy your new Lightning web component to your org.

```nolang
sf project deploy start --metadata LightningComponentBundle:myLightningWebComponent
```

**See Also**

- [Create Lightning Apps and Aura Components](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-create-lightning.md)
- [_Lightning Web Components Dev Guide_: Introducing Lightning Web Components](https://developer.salesforce.com/docs/component-library/documentation/lwc)
- [_VS Code Command_: SFDX: Create Lightning Web Component | Test](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/lwc-writing.html)
