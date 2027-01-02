---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d18883e6bab87ad350117a67c4daa0c754dfa595806583457f793f44e2e27ae5
title: Prerequisites for Custom Agent Actions Using Apex REST
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-apex/agent-apex-prerequisites.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-apex-prerequisites.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ef088826d725f8eb4afe2a77e1806f0edb04500f38bd4bc69edaab0730682a7
products:
  - Agentforce
---
# Prerequisites for Custom Agent Actions Using Apex REST

You must first install Agentforce Vibes Extension to use this feature. Agentforce Vibes is available in the [VS Code](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode) and [Open VSX](https://open-vsx.org/extension/salesforce/salesforcedx-vscode) marketplaces as a part of the Salesforce Extension Pack. You can install it in the VS Code desktop application, or just use it in [Agentforce Vibes IDE](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-overview.html), where the Salesforce Extension Pack (Expanded) comes pre-installed.

Agentforce Vibes Extension is enabled by default. Any developer with access to a Salesforce org can use the extension. See [Set Up Agentforce Vibes Extension](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/einstein-setup.html) for more details.

To validate and test documents to make sure that they work with your Apex REST implementation, make sure that the MuleSoft for Agentforce API Design Extension in the MuleSoft for Agentforce Extension Pack is installed. The Salesforce API Topic and Action Enablement and Salesforce Apex REST Best Practices governance rulesets are included in the MuleSoft for Agentforce Extension Pack.

## Apex REST Class Requirements for OAS Generation

An Apex REST class must be annotated with @RestResource. The class must contain at least one method annotated with either `@HttpGet`, `@HttpPost`, `@HttpPut`, `@HttpPatch`, or `@HttpDelete`. See [Apex REST Annotations](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_rest_annotations_list.htm).

In order for an Apex class to qualify to be registered as an OpenAPI spec in the API catalog, it must have annotation `@RestResource` and have sharing rules defined using either the `with sharing`, `without sharing`, or `inherited sharing` modifiers. Apex classes from installed managed packages don't qualify. Apex classes from installed managed packages don't qualify. The Apex code inside a managed package remains inaccessible, even if declared global.

## Set Up Your Salesforce DX Project

If this is your first time working in the VS Code IDE, check out the documentation for [Salesforce Extensions for Visual Studio Code](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/vscode-overview.html) and [Agentforce Vibes IDE](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-overview.html). You will also need to install the [Salesforce Command Line Interface (CLI)](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm).

- See [Create Project](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/create-project.html) to get set up with a new Salesforce DX project.
- See [Create a Project from a Repository](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/create-project.html#create-a-project-from-a-repository), if you have a Salesforce DX project in a GitHub repo that you want to use.

## Decompose Your External Service Registrations (Beta)

Decomposing [External Service Registration](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_externalserviceregistration.htm) (ESR) files makes them easier to work with because you can edit the OpenAPI v3 specification in a YAML editor in the VS Code IDE. To decompose your ESR metadata into YAML and metadata XML files, run `sf project convert source-behavior -b decomposeExternalServiceRegistrationBeta` in the command line to decompose existing ESR metadata files. New ESR files will be automatically decomposed upon generation. This command updates the `sfdx-project.json` file in your project to include the following:

```
"sourceBehaviorOptions": [
    "decomposeExternalServiceRegistrationBeta"
  ]
```

When deploying the decomposed ESR to the org, the ESR metadata type data is reconstructed into a single record by embedding the YAML contents into the metadata xml. See [External Service Registration Metadata for Apex REST](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-apex-verify-spec.md).

**note:** This feature is a pilot or beta service that is subject to the Beta Services Terms at <a href='https://www.salesforce.com/company/legal/agreements/'>Agreements - Salesforce.com</a> or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the <a href='https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992'>Product Terms Directory</a>. Use of this pilot or beta service is at the Customer's sole discretion.

## Log In to Your Salesforce Org

Your AI AppDev org comes ready for Salesforce development. Salesforce Extensions for VS Code and Agentforce Vibes IDE run commands against this org. Connect to this org and then bring your Apex REST classes into your Salesforce IDE to generate your OAS. See [Change or Open your Default Org](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/default-org.html) to learn more about connecting to a Salesforce org.

## Use the Org Browser to Retrieve Your Existing Apex REST Metadata

The Org Browser displays all the metadata types in your connected org and makes it easy to retrieve any metadata component. Use the org browser and navigate to your existing Apex REST classes for which you want to generate the OpenAPI document. Click the retrieve icon next to the metadata type to quickly retrieve the required classes. The retrieved classes are located in the `/force-app/main/default/classes` in your Salesforce project. See [Org Browser](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/org-browser.html) to learn more.
