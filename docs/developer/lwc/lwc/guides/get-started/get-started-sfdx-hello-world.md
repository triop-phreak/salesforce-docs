---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc8a0582f1de46530ae53fcd3fc5683c08125f611ff3e5d3371401f84c51b554
title: Hello World in a Scratch Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/get-started/get-started-sfdx-hello-world.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/get-started-sfdx-hello-world.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ff717c2ac6cbc49c95ec98cac5e776eb6ba96cfe8fd57d6fd912270ffd509c2
products:
  - Salesforce Platform
---
# Hello World in a Scratch Org

Let’s create a Hello World component and use Lightning App Builder to add it to a Lightning page. Then, we’ll view it in a scratch org.

**note:** Before you create a component, see [Set Up an Editor, Linter, and Org](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-editor-linter-org.md) and [Install the Salesforce CLI](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-cli.md).

## Create a Salesforce DX Project

A Salesforce DX project has a specific structure and a configuration file that identifies the directory as a Salesforce DX project.

In VS Code, press Command + Shift P, enter `sfdx`, and select **SFDX: Create Project**. For project name, enter `lwc-hello-world`.

You can also run this command from the command line.

```bash
cd PATH/TO/YOUR/SFDX/PROJECTS
sf project generate --name lwc-hello-world
cd lwc-hello-world
```

## Authorize Your Dev Hub Org

Before you can create a scratch org, authorize your Dev Hub org. Running this command opens a browser to the Salesforce login page. Enter your Dev Hub username and password. Authorize your Dev Hub only the first time you work on a project.

In VS Code, press Command + Shift P, enter `sfdx`, and select **SFDX: Authorize a Dev Hub**.

You can also run this command from the command line.

```bash
sf org login web
```

## Create a Default Scratch Org

In VS Code, press Command + Shift P, enter `sfdx`, and select **SFDX: Create a Default Scratch Org**. Accept the default values.

You can also run this command from the command line.

```bash
sf org create scratch -s -f config/project-scratch-def.json -a "lwchelloworld"
```

## Create a Lightning Web Component

Create Lightning web components in the `force-app/main/default/lwc` folder.

In VS Code, press Command + Shift P, enter `sfdx`, and select **SFDX: Create Lightning Web Component**. For desired directory, accept the default. For filename, enter `helloWorld`.

You can also run this command from the command line.

```bash
cd force-app/main/default/lwc
sf lightning generate component --type lwc -n helloWorld -d force-app/main/default/lwc
```

Use camel case to name your Lightning web components (`helloWorld`) because it maps to kebab-case in HTML (`<c-hello-world>`). See [Component Folder](https://developer.salesforce.com/docs/platform/lwc/create/create-components-folder.md).

## Create the Hello World Component

Add this code to the `helloWorld.js` file.

```javascript
import { LightningElement, api } from "lwc";

export default class HelloWorld extends LightningElement {
  @api name;
}
```

The [`@api` decorator](https://developer.salesforce.com/docs/platform/lwc/reference/reference-decorators.md) makes the `name` property public.

Add this code to the `helloWorld.html` file.

```html
<template>
  <lightning-card title="HelloWorld" icon-name="custom:custom14">
    <div class="slds-card__body slds-card__body_inner">Hello, {name}!</div>
  </lightning-card>
</template>
```

The [`{}` syntax](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-getter.md) binds the `name` property in the HTML template to the `name` property in the JavaScript class. The other markup gives the text some padding and wraps it in the `lightning-card` base component to make it look better.

## Configure the Component for Lightning App Builder

Configure the `helloWorld` component for Lightning App Builder so that we can add it to a Lightning page in our scratch org.

Open `helloWorld.js-meta.xml` and add the code in bold. To use the component in Lightning App Builder, set `<isExposed>` to `true`. The `<target>` lets us add the component to an app page. The `<targetConfigs>` section lets us set the component’s `name` property in Lightning App Builder.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata" fqn="anotherComponent">
    <apiVersion>45.0</apiVersion>
    <isExposed>true</isExposed>
    <masterLabel>Hello World</masterLabel>
    <description>Add a classic greeting to any page.</description>
    <targets>
      <target>lightning__AppPage</target>
    </targets>
    <targetConfigs>
      <targetConfig targets="lightning__AppPage">
          <property name="name" type="String" label="Name" placeholder="World" description="Enter the name of the person to greet."/>
      </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

You can also add [targets](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md) for the Lightning Experience home page, record pages, and Experience Builder.

## Push Source to the Scratch Org

In VS Code, press Command + Shift P, enter `sfdx`, and select **SFDX: Push Source to Default Scratch Org**.

You can also run this command from the command line.

```bash
sf project deploy start
```

## Open the Scratch Org

In VS Code, press Command + Shift P, enter `sfdx`, and select **SFDX: Open Default Scratch Org**.

You can also run this command from the command line.

```bash
sf org open
```

## Add the Component to a Lightning Page

1.  In the scratch org, in Setup, enter `bui` and click Lightning App Builder.
2.  To create a Lightning page, click New.
3.  Select App Page and click Next.
4.  Enter the label `Hello World`.
5.  Select Three Regions and click Finish.
6.  Drag the Hello World component from the Custom list of components to a region on the page.

    ![Screenshot of Lightning App Builder.](https://developer.salesforce.com/media/sfdx_lab.png)

7.  Select the component and enter a Name.
8.  Drag more Hello World components to the page, and set a different name for each component.
9.  When your page is complete, click Save and Activate.
10. On the Activation page, select an icon, then click Lightning Experience, and add the page to the Lightning Bolt app. Click Save.
11. To exit Lightning App Builder, click Back.
12. From the App Picker, click Bolt Solutions.
13. Click the Hello World tab to see your page and all its greetings.

![A Lightning page in Salesforce with 6 Hello World components, each with a different greeting.](https://developer.salesforce.com/media/sfdx_hello_world.png)

To return to Lightning App Builder to edit the page, click the gear and select Edit Page.

When you edit code, push it to the scratch org and hard refresh the browser.

**See Also**

- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
- [Get Started Coding](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-lwc.md)
