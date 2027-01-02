---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 130930ce7f5fef7db20f4f88e76c0b713091b0e25b3b47cedf8a1aae40b539c9
title: Using Anypoint Code Builder on Private Cloud Edition
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/start-acb-pce.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/start-acb-pce
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a74c1ca1bf68aec447a4bc0a4f062486cade0677c95a88f81ed8ef3cba20a12c
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Using Anypoint Code Builder on Private Cloud Edition

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Connect the Anypoint Code Builder to an Anypoint Platform Private Cloud Edition 4.3.0 control plane
and design, implement, and package Mule applications against that instance. Package a deployable JAR
and deploy it to a hybrid server in Runtime Manager on your private network. MuleSoft Vibes skills
are optional. When you use them, a coding agent on your machine calls Anypoint CLI against the same
Anypoint Platform Private Cloud Edition instance.

## Before You Begin

Before you connect Anypoint Code Builder to Anypoint Platform Private Cloud Edition, make sure you
have:

- An Anypoint Platform Private Cloud Edition 4.3.0 environment.

- Microsoft Visual Studio Code (VS Code) on your computer. Change the control plane. Browser-based
  Anypoint Code Builder doesn’t provide this setting.

- Network access from your computer to your Anypoint Platform Private Cloud Edition control plane
  URL.

- An Anypoint Platform account on anypoint.mulesoft.com. This account is separate from your Anypoint
  Platform Private Cloud Edition license. Anypoint Code Builder uses it to retrieve assets and
  export the application artifact.

- Network access to the Visual Studio Marketplace and npm, or the private distribution bundle and
  offline packages for Anypoint CLI and MuleSoft Vibes skills. Request the offline packages from
  your customer success manager.

- Node.js 22.0.0 or later and npm 7 or later, when you install Anypoint CLI or MuleSoft Vibes
  skills.

- Maven and a JDK on your terminal `PATH`, when a coding agent runs `mvn clean package`. Run
  `mvn -v` to confirm both are available.

- A connected app in Anypoint Platform Private Cloud Edition, when you use Anypoint CLI or MuleSoft
  Vibes skills. Grant the connected app only the scopes the skills need.

## Install Anypoint Code Builder for a Private Network

Install Anypoint Extension Pack from the Visual Studio Marketplace when your computer can reach the
Marketplace. When it can’t, install the private distribution bundle.

### Install from the Visual Studio Marketplace

In VS Code, to install **Anypoint Extension Pack**, see
[Setting Up Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb-desktop).

### Install the Private Distribution Bundle

The private distribution bundle is on the Customer Portal page in the Salesforce Help customer
portal. The installer script installs every Anypoint Code Builder extension.

To install the bundle:

1.  Unpack the bundle and run the installer.

    - macOS

    - Windows

    Decompress the private-dist archive. Open a terminal in the resulting folder and run:

    -

    ```bash
    ./install-bundle.sh
    ```

    Unzip the private-dist archive at the root of `C:\`, for example `C:\win32-x64-dist`. If you
    unzip it into a deeply nested folder, the install fails because the file paths exceed the
    Windows path-length limit.

    \+ In the extracted folder, right-click `install-bundle-windows.ps1` and select **Run with
    PowerShell**.

    \+ If PowerShell reports that `install-bundle-windows.ps1` can’t be loaded because the file
    isn’t digitally signed, open PowerShell in the extracted folder, run this command, and then run
    the script again from that same window:

    -

    ```powershell
    Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
    .\install-bundle-windows.ps1
    ```

2.  When the installer asks
    `Would you like to clean up your currently installed ACB extensions? (Y/n)`, enter `Y`.

    This removes the Anypoint Code Builder extensions already installed so the bundle starts from a
    clean set.

3.  When the install finishes, open the Command Palette and run **Developer: Reload Window**.

    The MuleSoft icon appears in the activity bar.

## Connect Anypoint Code Builder to Your Anypoint Platform Private Cloud Edition Control Plane

Anypoint Code Builder talks to the MuleSoft-hosted control plane until you select Private Cloud
Edition.

To connect to your Anypoint Platform Private Cloud Edition control plane:

1.  In VS Code, open **Settings** > **Extensions** > **Anypoint Code Builder (Platform)**.

    You can also open MuleSoft settings from the Command Palette. See
    [Set Anypoint Code Builder to a Different Control Plane](https://docs.mulesoft.com/anypoint-code-builder/start-acb#change-clouds).

2.  Set **Mule: Control Plane** to **Private Cloud Edition**.

3.  Set **Mule: Control Plane _Anypoint Platform Private Cloud Edition\_URL_** to your Anypoint
    Platform Private Cloud Edition control plane URL, for example
    `[https://pce.example.com](https://pce.example.com)`.

    Anypoint Code Builder uses this URL only when **Private Cloud Edition** is selected and imports
    custom SSL certificates for that host automatically.

4.  Restart Anypoint Code Builder.

5.  Open the Command Palette and run:

    ```command
    MuleSoft: Login to Anypoint Platform
    ```

    Anypoint Code Builder opens your Anypoint Platform Private Cloud Edition sign-in page. Sign-in
    uses OAuth or OIDC with the identity provider hosted by Anypoint Platform Private Cloud Edition.

6.  Confirm that the status bar shows your username.

Private cloud mode keeps application metadata in your network and blocks standard cloud telemetry.

If you use SSO or multi-factor authentication, set the `ANYPOINT_BEARER_TOKEN` environment variable
in your terminal to an access token from your authenticated Anypoint Platform session.

For the setting descriptions, see [Mule: Control Plane](https://docs.mulesoft.com/anypoint-code-builder/ref-mule-settings#setting-region) and
[Mule: Control Plane _Anypoint Platform Private Cloud Edition\_URL_](https://docs.mulesoft.com/anypoint-code-builder/ref-mule-settings#setting-pce-url).

## Configure Anypoint CLI for Anypoint Platform Private Cloud Edition

Anypoint CLI plugins for Anypoint Platform Private Cloud Edition manage business groups, roles, and
federated identity settings, Design Center projects, Exchange assets and Maven dependencies, and API
Manager registration, contracts, and policies. The CLI runs in the VS Code terminal and in other
shells, including CI/CD jobs, against your Anypoint Platform Private Cloud Edition instance.

Install the CLI and confirm that it runs:

```bash
npm install -g anypoint-cli-v4-public
anypoint-cli-v4 --version
```

If the shell returns `command not found`, add npm’s global bin directory to your `PATH`.

Install the plugins that Anypoint Platform Private Cloud Edition supports:

```bash
anypoint-cli-v4 plugins:install anypoint-cli-account-plugin
anypoint-cli-v4 plugins:install anypoint-cli-api-manager-plugin
anypoint-cli-v4 plugins:install anypoint-cli-exchange-plugin
anypoint-cli-v4 plugins:install mulesoft-anypoint-cli-designcenter-plugin
```

To install the CLI from the offline package, unzip the Anypoint CLI installer and run the install
script from that folder. The script installs the CLI and the plugins:

```bash
./install.sh
```

Run `anypoint-cli-v4 plugins` and confirm that all four plugins are listed.

Anypoint CLI runs on Node.js, which rejects an Anypoint Platform Private Cloud Edition TLS
certificate it doesn’t recognize. Point Node.js at the certificate before you call the CLI.

On macOS or Linux, save the certificate and point Node.js at it:

```bash
echo | openssl s_client -connect pce.example.com:443 -showcerts 2>/dev/null | openssl x509 -outform PEM > anypoint.pem
export NODE_EXTRA_CA_CERTS=$(pwd)/anypoint.pem
```

Replace `pce.example.com` with your Anypoint Platform Private Cloud Edition host. Add the `export`
line to your shell profile, such as `~/.zshrc`, so new terminals and your coding agent pick it up.

On Windows, open your Anypoint Platform Private Cloud Edition URL in Chrome or Edge, view the site
certificate, and export it as a Base64-encoded PEM file. Then point Node.js at it and restart VS
Code:

```powershell
setx NODE_EXTRA_CA_CERTS "C:\certs\anypoint.pem"
```

If your Anypoint Platform Private Cloud Edition certificate comes from an internal CA, set
`NODE_EXTRA_CA_CERTS` to your organization’s root CA file instead.

Point the CLI at your Anypoint Platform Private Cloud Edition host, organization, environment, and
connected app. Use the hostname only, without `https://`.

```bash
anypoint-cli-v4 conf host pce.example.com
anypoint-cli-v4 conf organization <root-org-id>
anypoint-cli-v4 conf client_id <your-client-id>
anypoint-cli-v4 conf client_secret <your-client-secret>
anypoint-cli-v4 conf session.selectedOrganization.id <your-org-id>
anypoint-cli-v4 conf session.selectedEnvironment.id <your-environment-id>
```

The CLI stores these values in its local config. The agent acts with the permissions of the
connected app.

Confirm the connection:

```bash
anypoint-cli-v4 account:business-group:list
```

When the command returns your Anypoint Platform Private Cloud Edition business groups, the CLI is
talking to your instance. For other `conf` keys, see
[Authentication to the Anypoint Platform CLI](https://docs.mulesoft.com/anypoint-cli/latest/auth).

## Add MuleSoft Vibes Skills

MuleSoft Vibes is optional on Anypoint Platform Private Cloud Edition. The skills are files on your
machine. They run in a coding agent such as Claude Code, Cursor, or others. The skills call the
Anypoint CLI you configured for Anypoint Platform Private Cloud Edition.

Point the coding agent at your organization’s internal model endpoint so prompts and code stay
inside your network.

The MuleSoft Vibes assistant inside Anypoint Code Builder, including Einstein generative AI, is
available on the US, EU, Canada, Brazil, Japan, India, Australia, and United Kingdom cloud hosts.
See [MuleSoft Vibes Overview](https://docs.mulesoft.com/anypoint-code-builder/mulesoft-vibes).

To install the skills when your computer can reach npm:

1.  Install `@salesforce/anypoint-cli-dx-mule-plugin` version 1.3.0 or later:

    ```bash
    npm install -g @salesforce/anypoint-cli-dx-mule-plugin@latest
    ```

2.  Add the MuleSoft skills:

    ```bash
    npx skills add mulesoft/mulesoft-dx/skills/mule-development
    ```

To install from the offline package, install the DX Mule plugin from the local file, then add the
skills from the unzipped skills folder:

```bash
npm install -g ./<dx-mule-plugin-file>.tgz
npx skills add ./<path-to-unzipped>/skills/mule-development
```

The installer asks you to:

1.  Keep **Universal (`.agents/skills`)** selected, and select any other approved agents, such as
    **Claude Code (`.claude/skills`)**.

2.  Choose **Project** or **Global** for the scope.

3.  Choose **Symlink (Recommended)**.

4.  Confirm the installation.

For the full installer steps and the skills catalog, see
[Using Skills with MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/vibes-skills).

To add organization-specific rules, such as naming conventions, standard headers, or required
logging, see [Workflows and Rules](https://docs.mulesoft.com/anypoint-code-builder/vibes-workflows-commands). To store private skills in a
repository, see
[Sharing Rules and Skills from GitHub with MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/vibes-share-rules-skills-github) and
[Set Up Skills in Your Project](https://docs.mulesoft.com/anypoint-code-builder/vibes-skills#set-up-skills-in-your-project).

### Check the CLI and the Skills

Before you build an application, confirm:

1.  The Anypoint Code Builder status bar shows that you are signed in to your Anypoint Platform
    Private Cloud Edition instance.

2.  `anypoint-cli-v4 account:business-group:list` returns your Anypoint Platform Private Cloud
    Edition business groups.

3.  The skills you installed appear under `.agents/skills` or `.claude/skills` in your project.

### Build an Application in Phases

Ask the agent to build one phase at a time so you can review each change in the Anypoint Code
Builder canvas. Give the agent the source and target systems, schemas, and business rules.

1.  Generate a phased plan from your API specification, data documentation, and product requirements
    document (PRD).

2.  Implement one phase at a time. Each phase must finish `mvn clean package` with `BUILD SUCCESS`
    before the next phase starts.

3.  Write MUnit tests for the finished flows.

4.  Document the application.

Name the `build-mule-integration` skill in the prompt, limit the prompt to one phase, and make the
Maven build the gate:

```text
Use /build-mule-integration.
Read IMPLEMENTATION_PLAN.md and implement Phase 1 only: <first endpoints in your plan>.
When you're done, run mvn clean package.
If it isn't BUILD SUCCESS, stop and report the error. Don't start Phase 2.
```

Review the flow in the canvas before you start the next phase. If the build fails, send the error or
your notes back to the agent, or revert the phase and narrow its scope.

`build-mule-integration` builds flows and applications from a specification and can add MUnit tests
to an existing application. `secure-mule-app` scans configuration for security risks, encrypts
secure properties, and suggests logging improvements. `generate-doc-description` writes
`doc:description` values for flows that don’t have them. You can also prompt for DataWeave mappings.
For the skill descriptions, see [MuleSoft Skills Catalog](https://docs.mulesoft.com/anypoint-code-builder/vibes-skills#mulesoft-skill-catalog).

## Choose a Mule Runtime Version for Anypoint Platform Private Cloud Edition

Anypoint Platform Private Cloud Edition 4.3.0 supports these Mule runtime versions:

<table><colgroup><col> <col></colgroup><thead><tr><th>Mule runtime engine</th><th>Java</th></tr></thead><tbody><tr><td><p>4.6</p></td><td><p>8 and 17</p></td></tr><tr><td><p>4.9</p></td><td><p>17</p></td></tr><tr><td><p>4.11</p></td><td><p>17</p></td></tr><tr><td><p>4.12</p></td><td><p>17</p></td></tr></tbody></table>

Bundled Mule runtime versions in Anypoint Code Builder are available when the control plane is
Private Cloud Edition. To add a runtime that Anypoint Code Builder doesn’t include, see
[Add a Mule Runtime Version Locally](https://docs.mulesoft.com/anypoint-code-builder/start-acb#add-local-mule-runtime).

Anypoint Code Builder doesn’t validate that a Mule runtime version is compatible with your Anypoint
Platform Private Cloud Edition environment. Confirm compatibility before you run or deploy.

Anypoint Platform Private Cloud Edition 4.3.0 supports FIPS 140-3. To enable FIPS mode in Anypoint
Code Builder, see [Configuring FIPS Compliance in Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-fips-compliance).
That topic requires a FIPS 140-3 compliant runtime: Mule runtime 4.9 (LTS) or 4.10 and later, and
Java 17 for Mule runtime 4.9.

For bundled and project versions, see
[Version Settings for Mule, Java, and Connectors](https://docs.mulesoft.com/anypoint-code-builder/int-versions).

## Deploy a Mule Application to Anypoint Platform Private Cloud Edition

Develop the specification, the flow, DataWeave transformations, and security configuration in
Anypoint Code Builder.

- To design a specification, run `MuleSoft: Design an API`. Anypoint Code Builder validates the
  specification locally. To mock the API on your machine, use the API Console. See
  [Designing API Specs and Fragments](https://docs.mulesoft.com/anypoint-code-builder/des-designing-api-specs).

- To stub an interface from a specification, run `MuleSoft: Implement an API Specification`. See
  [Implementing OAS, RAML, AsyncAPI, and GraphQL APIs](https://docs.mulesoft.com/anypoint-code-builder/imp-implement-api-specs).

- To create a project from the canvas, select **Develop an Integration**. See
  [Creating Integrations](https://docs.mulesoft.com/anypoint-code-builder/int-create-integrations).

- To import an asset from Exchange, run `MuleSoft: Import Asset from Exchange`.

- Create and run MUnit tests before you package the application. See
  [Testing Projects with MUnit](https://docs.mulesoft.com/anypoint-code-builder/int-test-munit).

- Run a local debug session from the Run and Debug view before you package. See
  [Debugging Mule Applications](https://docs.mulesoft.com/anypoint-code-builder/int-debug-mule-apps).

`MuleSoft: Deploy to CloudHub` deploys to CloudHub or CloudHub 2.0. To deploy to Anypoint Platform
Private Cloud Edition, export a deployable JAR and upload it in Runtime Manager.

The hybrid server must be registered and in the **Running** state. See
[Deploying Mule Applications to Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/deploy-apps).

To package the application:

1.  In the VS Code Explorer, right-click `mule-artifact.json` or any XML file in `src/main/mule`.

    You can also open the Command Palette and run `MuleSoft: Export Mule Project`.

2.  Select **Export Mule Project**.

3.  Choose **Deployable JAR**.

4.  Select **Include Project Sources**.

    Project sources let you import the project again later.

5.  Save the JAR on your computer.

See [Deployable JAR](https://docs.mulesoft.com/anypoint-code-builder/int-export-mule-project#deployable).

To deploy the JAR:

1.  Log in to Anypoint Platform Private Cloud Edition and open Runtime Manager.

2.  Select the environment, and then click **Deploy Application**.

3.  Set **Deployment Target** to your hybrid server or cluster.

4.  Click **Choose File** > **Upload File** and select the JAR.

5.  Click **Deploy Application**.

After the application status is **Started**, apply API Manager policies to the endpoints. Use API
Manager in Anypoint Platform Private Cloud Edition, or the Anypoint CLI API Manager plugin.

To validate the deployment:

1.  In Runtime Manager, wait until the application status is **Started**.

2.  Send a request to the server IP and the port in your HTTP Listener, for example
    `[http://10.0.0.1:8081/api/test](http://10.0.0.1:8081/api/test)`.

3.  Open the **Logs** tab in Runtime Manager and confirm that the request was processed.

## Publish an Asset to Exchange on Anypoint Platform Private Cloud Edition

Publishing an asset directly from Anypoint Code Builder to Exchange on Anypoint Platform Private
Cloud Edition has partial support. Publish the deployable JAR from Exchange in Anypoint Platform
Private Cloud Edition:

1.  In Anypoint Platform Private Cloud Edition, open Exchange.

2.  Click **Publish New Asset**.

3.  Enter an asset name and select **Mule Application** as the asset type.

4.  Upload the same JAR file.

The asset is published to your organization’s private library.

To publish an API specification from Anypoint Code Builder on a MuleSoft-hosted control plane, see
[Publishing API Projects to Exchange](https://docs.mulesoft.com/anypoint-code-builder/des-publish-api-spec-to-exchange).

## See Also

- [Set Anypoint Code Builder to a Different Control Plane](https://docs.mulesoft.com/anypoint-code-builder/start-acb#change-clouds)

- [Configuring Anypoint Code Builder for Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/config-code-builder)

- [Deploying Mule Applications Using Anypoint Code Builder](https://docs.mulesoft.com/private-cloud/latest/deploy-apps-code-builder)

- [Deploying Mule Applications to Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/deploy-apps)

- [Using Skills with MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/vibes-skills)

- [Allow URLs and Antivirus Exclusions for Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/urls-to-allow)
