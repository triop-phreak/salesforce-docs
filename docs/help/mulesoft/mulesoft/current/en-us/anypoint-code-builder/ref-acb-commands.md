---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 187bf61cb3eb40cb0acaebd7301ca5c73590ccf97c7b5091195d3233dbce869b
title: Command Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/ref-acb-commands.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/ref-acb-commands
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 61b111613b8d4bb0887655d4030711a610c862b4fd9da87340ea4cecf5e228b3
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Command Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Code Builder provides a set of commands through the Command Palette.

## MuleSoft Commands

### Platform Commands

- Open MuleSoft Vibes from the Command Palette.

  ```command
  MuleSoft: Open MuleSoft Vibes
  ```

- Export troubleshooting information, including logs and workspace details. See
  [Export Troubleshooting Information](https://docs.mulesoft.com/anypoint-code-builder/troubleshooting#export-troubleshooting-info).

  ```command
  MuleSoft: Export Troubleshooting Information
  ```

- Import an existing Studio workspace into Anypoint Code Builder.

  ```command
  MuleSoft: Import Studio Workspace
  ```

- Log in to Anypoint Platform from. See [Log in through the Command Palette](https://docs.mulesoft.com/anypoint-code-builder/start-acb#login-ide).

  ```command
  MuleSoft: Login to Anypoint Platform
  ```

- Open the **Settings** page for Anypoint Code Builder settings, which include settings for the
  Anypoint Platform control plane, such as a MuleSoft-hosted cloud or Private Cloud Edition. For an
  example, see [Set Anypoint Code Builder to a Different Control Plane](https://docs.mulesoft.com/anypoint-code-builder/start-acb#change-clouds).

  ```command
  MuleSoft: Open ACB Settings
  ```

- Open the **Welcome** tab for Anypoint Code Builder. See an example in
  [Discovering the UI](https://docs.mulesoft.com/anypoint-code-builder/start-discover-ui).

  ```command
  MuleSoft: Show Welcome
  ```

- Open project dependencies in the Explorer view. See
  [Viewing Project Dependencies](https://docs.mulesoft.com/anypoint-code-builder/start-view-project-dependencies).

  ```command
  MuleSoft: Show Project dependencies
  ```

### Integration Commands

- Deploy an integration or implementation to CloudHub. See
  [Deploy an App to CloudHub](https://docs.mulesoft.com/anypoint-code-builder/int-deploy-mule-apps#deploy-an-app-to-cloudhub).

  ```command
  MuleSoft: Deploy Mule Project to CloudHub
  ```

- Start an integration project. You can also start an integration project from the UI. See
  [Creating Integrations](https://docs.mulesoft.com/anypoint-code-builder/int-create-integrations).

  ```command
  MuleSoft: Develop an Integration
  ```

- Create a shareable or deployable JAR from your project. See
  [Export Mule Project](https://docs.mulesoft.com/anypoint-code-builder/int-export-mule-project#export-mule-project).

  ```command
  MuleSoft: Export Mule Project
  ```

- Download a supported Java Development Kit version for local development.

  ```command
  MuleSoft: Download JDK
  ```

- Download a Mule runtime version for local development.

  ```command
  MuleSoft: Download Mule Runtime
  ```

- Import an API spec from Exchange and scaffold it into an implementation project. See
  [Scaffold an API and Create an Integration Project](https://docs.mulesoft.com/anypoint-code-builder/imp-implement-api-specs#scaffold-new-integration).

  ```command
  MuleSoft: Implement an API Specification
  ```

- Import a connector, REST or GraphQL library, or DataWeave library from Anypoint Exchange. See
  examples in
  [Import a Connector from Exchange](https://docs.mulesoft.com/anypoint-code-builder/int-create-integrations#import-connectors-from-exchange),
  [Import an API Spec into an Existing Implementation Project](https://docs.mulesoft.com/anypoint-code-builder/imp-implement-api-specs#import-spec-into-project),
  and [Import a DataWeave Library](https://docs.mulesoft.com/anypoint-code-builder/int-configure-dw-expressions#import-a-dataweave-library).

  ```command
  MuleSoft: Import Asset from Exchange
  ```

- Import a JAR file for a Mule project and load it into a workspace. See
  [Importing Projects into Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/int-import-mule-project).

  ```command
  MuleSoft: Import a Mule Project
  ```

- Open custom metadata management for a Mule project.

  ```command
  MuleSoft: Manage Custom Metadata
  ```

- Publish an integration project to Anypoint Exchange.

  ```command
  MuleSoft: Publish Mule Project to Exchange
  ```

- Save and hot-deploy to a local Mule runtime.

  ```command
  MuleSoft: Save and Hot-deploy to Local Runtime
  ```

- Run a Mule application locally.

  ```command
  MuleSoft: Run Mule Application
  ```

- Run a saved multi-project launch configuration from your workspace. See
  [Running Multiple Local Integration Projects with MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/vibes-run-multiple-integration-projects-locally).

  ```command
  MuleSoft: Run Multi-Project Configuration
  ```

- Open Mule project properties.

  ```command
  MuleSoft: Open Mule Project Properties
  ```

- Toggle the canvas layout between classic and descriptive views.

  ```command
  MuleSoft: Toggle Canvas Layout (Classic/Descriptive)
  ```

### API and Governance Commands

- Add an API spec fragment from Exchange to the project directory to include the fragment in your
  spec. See
  [Add a Fragment from Exchange to Your Project](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-fragments#add-fragment-to-project).

  ```command
  MuleSoft: Add Fragment dependency from Exchange
  ```

- Open the API Console from an API design project. See
  [Creating and Importing API Specifications](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-specs).

  ```command
  MuleSoft: Show API Console
  ```

- Start an API design project. You can also start the project from the UI. See
  [Creating and Importing API Specifications](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-specs).

  ```command
  MuleSoft: Design an API
  ```

- Scaffold a local API spec project into an implementation project. See
  [Scaffold an API Spec into a New Implementation Project](https://docs.mulesoft.com/anypoint-code-builder/imp-implement-local-apis).

  ```command
  MuleSoft: Implement this local API
  ```

- Import an API spec from MuleSoft VCS. See
  [Import an API Specification from MuleSoft VCS](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-specs#import-spec).

  ```command
  MuleSoft: Import API Specification from MuleSoft VCS
  ```

- Open API project properties.

  ```command
  MuleSoft: Open API Project Properties
  ```

- Publish an API project to Anypoint Exchange. See
  [Publish an API spec to Exchange](https://docs.mulesoft.com/anypoint-code-builder/des-publish-api-spec-to-exchange#publish-spec).

  ```command
  MuleSoft: Publish API Project to Exchange
  ```

- Re-scaffold an API after updating a local API spec. See
  [Re-Scaffold the API Spec](https://docs.mulesoft.com/anypoint-code-builder/imp-implement-local-apis#rescaffold-api-spec).

  ```command
  MuleSoft: Re-scaffold this local API
  ```

  > [!NOTE] This command is available only for API specifications that haven’t been published to
  > Anypoint Exchange. If you publish the spec to Exchange, re-scaffolding is no longer available
  > for that asset.

- Open the API Governance panel in an API design project. For information about rulesets, see
  [Validating API Specifications Against Governance Rulesets](https://docs.mulesoft.com/anypoint-code-builder/des-govern-api).

  ```command
  MuleSoft: Show API Governance
  ```

- Change a governance ruleset version in an API design project. For information about rulesets, see
  [Validating API Specifications Against Governance Rulesets](https://docs.mulesoft.com/anypoint-code-builder/des-govern-api).

  ```command
  MuleSoft: Change Ruleset Version
  ```

- Remove a governance ruleset from an API design project. For information about rulesets, see
  [Validating API Specifications Against Governance Rulesets](https://docs.mulesoft.com/anypoint-code-builder/des-govern-api).

  ```command
  MuleSoft: Remove Governance Ruleset
  ```

- Run governance validation across all rulesets and rules in the project. For information about
  rulesets, see [Validating API Specifications Against Governance Rulesets](https://docs.mulesoft.com/anypoint-code-builder/des-govern-api).

  ```command
  MuleSoft: Run Governance Validation with all Rulesets and Rules
  ```

- Sync centralized governance rulesets. For information about rulesets, see
  [Validating API Specifications Against Governance Rulesets](https://docs.mulesoft.com/anypoint-code-builder/des-govern-api).

  ```command
  MuleSoft: Sync Centralized Rulesets
  ```

- Sync centralized rulesets and run governance validation. For information about rulesets, see
  [Validating API Specifications Against Governance Rulesets](https://docs.mulesoft.com/anypoint-code-builder/des-govern-api).

  ```command
  MuleSoft: Sync and Run Validation
  ```

- View API conformance status in Exchange. For information about rulesets, see
  [Validating API Specifications Against Governance Rulesets](https://docs.mulesoft.com/anypoint-code-builder/des-govern-api).

  ```command
  MuleSoft: View API Conformance Status on Exchange
  ```

### Agent Network Commands

- Create an Agent Network project.

  ```command
  MuleSoft: Create an Agent Network Project
  ```

- Add Exchange assets to an Agent Network project.

  ```command
  MuleSoft: Add Exchange Assets to Agent Network Project
  ```

- Deploy an Agent Network project.

  ```command
  MuleSoft: Deploy Agent Network
  ```

- Publish Agent Network assets.

  ```command
  MuleSoft: Publish Agent Network Assets
  ```

- Set up Agent Network gateways.

  ```command
  MuleSoft: Set Up Agent Network Gateways
  ```

## Other Commands

Other helpful commands include the following:

- Open a project folder from the Command Palette. For examples, see
  [Adding Folders to Your Home Directory](https://docs.mulesoft.com/anypoint-code-builder/start-add-folders).

  ```command
  File: Open Folder
  ```

- Open the Anypoint Code Builder panel. The panel provides links to frequent actions. See an example
  in [Discovering the UI](https://docs.mulesoft.com/anypoint-code-builder/start-discover-ui).

  ```command
  View: Show Anypoint Code Builder
  ```
