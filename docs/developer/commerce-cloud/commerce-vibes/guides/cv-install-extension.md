---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b33d24cd24ba7b09213c739e3edf1e2509c508640dc96da44a10c566c6520ce
title: Install and Launch the Commerce Vibes Extension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-vibes/guides/cv-install-extension.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cv-install-extension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57e5fa9b6895ebf628d74be42e4bc9ae200b56adeaa3e1df9e7a42d46cef60ff
products:
  - B2C Commerce
---
# Install and Launch the Commerce Vibes Extension

Install Agentforce Commerce Vibes extension in Visual Studio Code and log in to your Salesforce org.

## Prerequisites

- Visual Studio Code version 1.101.0 or later
- Salesforce B2C Commerce account
- Node.js version 22.15.1 or later
- (Optional) `dw.json` in your workspace root to run the B2C CLI
- The supported Salesforce editions in [Set Up Agentforce Vibes for Your Org](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-settings.html)

## Installation Steps

Enable Agentforce Vibes, then install the Agentforce Commerce Vibes extension and its dependencies.

1. Set up prerequisites for Agentforce Vibes. Enable Agentforce Vibes, Agentforce Vibes IDE, Einstein, and assign licenses by following the steps in [Set Up Agentforce Vibes for Your Org](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-settings.html) in the Agentforce Vibes documentation.
   Agentforce Commerce Vibes is based on Agentforce Vibes and shares the same prerequisites.
2. Open Visual Studio Code.
3. Install the Agentforce Commerce Vibes extension from the VS Code Marketplace.

   a. Click the extensions icon in the Activity Bar, on the left navigation pane, and search for "Agentforce Commerce Vibes".

   b. On the extension's page, click **Install** to install the extension. For more information, see [Use extensions in Visual Studio Code](https://code.visualstudio.com/docs/configure/extensions/extensions) in the Visual Studio Code documentation.

4. Launch the Commerce Vibes extension by clicking the ![Commerce Vibes icon](https://developer.salesforce.com/docs/media/commerce-vibes/cv-com-vibes-icon.png '{"class": "image-icon-sm"}') icon in the Activity Bar.
5. Click the checklist icon on the top right corner of the Agentforce Commerce Vibes panel.
6. In the checklist panel, click **B2C Commerce CLI** to install the B2C CLI to run CLI commands locally.

   This action runs the `npm install -g @salesforce/b2c-cli` command. If you have an earlier version of the B2C CLI, it is updated. The output of the command displays in the Terminal panel. After the installation completes, the status of the **B2C Commerce CLI** dependency is refreshed in the checklist panel.

7. Click **B2C Commerce Extension** to install the Salesforce B2C Commerce extension from the VS Code Marketplace, which is a dependency of Commerce Vibes.

   For more information about the B2C CLI and extension, see [Agentic B2C Developer Toolkit](https://developer.salesforce.com/docs/commerce/b2c-commerce/guides/b2c-developer-tooling.md). After the installation completes, the status of the **B2C Commerce Extension** dependency is refreshed in the checklist panel. The B2C Commerce project isn't marked as ready if you haven't created a B2C project yet. For Commerce Org Connection, you enable it in the next step when logging into Salesforce.

   ![Checklist panel shows the status of installed extensions and CLI](https://developer.salesforce.com/docs/media/commerce-vibes/cv-checklist.png '{"class": "image-xl"}')

**note:** The extensions can be disabled if the opened folder in VS Code is untrusted. Make sure you add the folder as a trusted folder in VS Code. See [Workspace Trust](https://code.visualstudio.com/docs/editing/workspaces/workspace-trust) in the Visual Studio Code documentation.

## Launch Commerce Vibes and Log in

After installing the Commerce Vibes extension, launch it to log into your Salesforce org.

1. If you haven't already done so, launch the extension by clicking the Commerce Vibes icon ![Commerce Vibes icon](https://developer.salesforce.com/docs/media/commerce-vibes/cv-com-vibes-icon.png '{"class": "image-icon-sm"}') in the Activity Bar.
2. In the Agentforce Commerce Vibes panel, click the checklist icon in the top right corner.
   A checklist appears showing the status of the prerequisite items.
3. Click the **Commerce Org Connection** step to open the login dialog.
4. Provide the org instance URL.
   The instance URL can be the default login URL, My Domain or custom domain URL, or a sandbox instance.
   The extension opens a terminal to run the Salesforce CLI login command. After authenticating in your browser, click **Check Status** to validate the connection. Examples of org URLs:
   - Production: `login.salesforce.com` or `mycompany.my.salesforce.com`
   - Sandbox: `mycompany--sandbox1.sandbox.my.salesforce.com`
5. Provide the username and password.

### Optional: Log in with the Salesforce CLI

Instead of logging in through the login dialog in VS Code, run the Salesforce CLI command directly in your terminal. See [Install Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm) in the _Salesforce CLI Setup Guide_.

- For production orgs using default login URL:

  ```bash
  sf org login web --set-default
  ```

- For any other org (sandbox, My Domain, or a custom domain). Replace `<your-org-url>` with the full URL you use to log into Salesforce (for example, `mycompany--dev.sandbox.my.salesforce.com`).

  ```bash
  sf org login web --instance-url https://<your-org-url> --set-default
  ```

## Optional: Configure B2C Commerce Credentials

Administration tasks need credentials for your B2C Commerce instance. A project `dw.json` file is one option; the B2C CLI and MCP also support global configuration and environment variables. For more information about the `dw.json` file content, see [Configuration](https://salesforcecommercecloud.github.io/b2c-developer-tooling/guide/configuration.html#configuration-file) in the _Agentic B2C Developer Toolkit_.

1. Create a `dw.json` at your project root folder.
   ```
   {
      "hostname": "abcd-123.dx.commercecloud.salesforce.com",
      "code-version": "<version>",
      "client-id": "<client-id-value>",
      "client-secret": "<client-secret-value>",
      "username": "<your-username>",
      "password": "<your-access-key>"
   }
   ```
2. To provide the `client-id` and `client-secret`, see [Add an API Client in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_add_api_client_id.htm&type=5).
3. To access the code version in B2C Commerce, go to **Administration > Site Development > Code Deployment**.
4. For WebDav authentication, which is used only for code deployments and file operations, provide a username and password. For the password, use the access key. See [Create an Access Key for Logins for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_access_keys_for_business_manager.htm&type=5) in _Salesforce Help_.
5. To add an OCAPI data permission, go to **Administration > Site Development > Open Commerce API Settings**, add specific permission for the Account Manager client ID. For example, to run B2C jobs, add the value for the client ID: `"resource_id": "/jobs/*/executions"`.

## See Also

- [Get Started with Agentforce Commerce Vibes](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cv-build-storefront-next-project.md)
