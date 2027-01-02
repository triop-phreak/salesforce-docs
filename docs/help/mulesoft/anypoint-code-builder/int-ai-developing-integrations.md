---
product: Anypoint Code Builder
---

# Developing Integrations Using MuleSoft Vibes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MuleSoft Vibes plans, builds, and updates Mule applications in Anypoint Code Builder. Describe the
integration in a natural language message. To get a proposal first, turn on **Plan**, and then
accept or undo each file change. See [Reviewing MuleSoft Vibes File Changes](vibes-review-changes).
MuleSoft Vibes integrates with the [MuleSoft MCP Server](../mulesoft-mcp-server/) and supports many
capabilities, such as:

- Developing API specifications

- Creating and configuring applications

- Searching for assets

- Deploying and managing instances

- Managing custom metadata

All of these actions are driven by natural language messages.

When you generate an integration, MuleSoft Vibes transforms your business logic into a Mule
application. The generated application includes:

- Flows

- Connector configurations

- A sample `config.properties` file

- Dependencies required for connectors, such as Salesforce and HTTP

These capabilities are powered by large language models (LLMs) that run within the Salesforce Shared
Trust Boundary.

> [!NOTE] The MuleSoft Vibes assistant in Anypoint Code Builder is available on US, EU, Canada,
> Brazil, Japan, India, Australia, United Kingdom, and MuleSoft Government Cloud Plus cloud hosts.
> On Anypoint Platform Private Cloud Edition, MuleSoft Vibes skills are optional and run in a coding
> agent on your machine. See [start-acb-pce.adoc#vibes-skills-pce](start-acb-pce#vibes-skills-pce).

## Before You Begin

Before you start creating your API spec, make sure you meet the following prerequisites:

- [Set up and access Anypoint Code Builder](start-acb).

- Use Visual Studio Code 1.101.0 or later.

- Make sure you have the
  [required Anypoint Code Builder permissions](start-configure-permissions#permissions).

- Ensure you have the following permissions to use MuleSoft Vibes:

  - **Mule Developer Generative AI User**

- Make sure Einstein is enabled in Access Management. For more information, see
  [Enabling Einstein for Anypoint Platform](../access-management/enabling-generative-ai).

  > [!NOTE] If you don’t have a Salesforce organization, work with your account executive to
  > provision a US$0 Salesforce organization with generative AI enabled. A $0 Salesforce
  > organization doesn’t expire.

On Anypoint Platform Private Cloud Edition, MuleSoft Vibes skills are optional and run in a coding
agent on your machine. See [start-acb-pce.adoc#vibes-skills-pce](start-acb-pce#vibes-skills-pce).

> [!NOTE] MuleSoft Vibes always uses the permissions of the Anypoint Platform user who is logged
> into Anypoint Code Builder, and can only execute actions that the authenticated user has
> permission to perform in Anypoint Platform.

## Unified MuleSoft Vibes Experience

MuleSoft Vibes provides a single panel where you can develop integrations and API specifications.
Unlike earlier versions of generative features, it does not insert output through a separate panel.
Instead, it writes directly into your project files when you grant edit permissions.

Depending on your settings, MuleSoft Vibes can:

- Request approval before writing to your files.

- Write automatically if **Auto-approve** is enabled in the MuleSoft Vibes settings.

For details on configuring permissions and server connections, see
[Troubleshooting AI Features in Anypoint Code Builder](troubleshoot-generative-ai).

## Provide Additional Context

You can improve the accuracy of generated outputs by adding extra context to MuleSoft Vibes. Besides
the message you send in the panel, you can attach these types of input:

- **Files** – Add a requirements file or other reference documents.

- **Folders** – Provide an entire project folder for MuleSoft Vibes to consider.

- **Terminal Input** – Share terminal outputs as context for the request.

This context helps MuleSoft Vibes generate flows and API specifications that align more closely with
your requirements.

## Trust Layer

The Einstein trust layer bridges Anypoint Platform and the LLMs, as shown in this flow:

![Flow depicting how the trust layer works, including the steps of the flow](_images/acb-einstein-trust-layer.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>You create a message based on your use case and send it to MuleSoft Vibes.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>To minimize inaccurate responses, messages are grounded with MuleSoft proprietary data and user context.</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>To ensure safe data transfer to external LLMs, the message is sent via a secure gateway.</td></tr><tr><td><i data-value="4"></i><b>4</b></td><td>All data remains within Salesforce-managed boundaries.</td></tr><tr><td><i data-value="5"></i><b>5</b></td><td>After the LLM generates a response, the content is returned through the secure gateway.</td></tr><tr><td><i data-value="6"></i><b>6</b></td><td>MuleSoft validates the generated output to ensure compatibility with the MuleSoft ecosystem.</td></tr><tr><td><i data-value="7"></i><b>7</b></td><td>Anypoint Code Builder logs the interaction for monitoring before surfacing the validated response.</td></tr></tbody></table>

> [!IMPORTANT] This feature uses AI models that can produce inaccurate or harmful responses. Review
> the generated output for accuracy and safety before using it. You assume responsibility for the
> output when making business decisions.

## See Also

- [Troubleshooting](troubleshooting)

- [Reviewing MuleSoft Vibes File Changes](vibes-review-changes)

- [Upgrading Mule Apps with MuleSoft Vibes](vibes-upgrade-mule-app)

- [Creating API Specs with MuleSoft Vibes](vibes-api-ai-create-spec)

- [Custom metadata in MuleSoft Vibes](int-manage-custom-metadata#custom-metadata-vibes)
