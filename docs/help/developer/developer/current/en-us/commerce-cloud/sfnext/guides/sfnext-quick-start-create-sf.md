---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c456514dcb7e7e8e8eecb6d12b56263d33068dfc098377546f8c2082ad25bb0f
title: Explore Storefront Next Code Locally
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-quick-start-create-sf.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-quick-start-create-sf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 879597f1779db5bce6f1526de7b27e53c805ed33d9422eb45e03b22c7d5d772a
products:
  - B2C Commerce
---
# Explore Storefront Next Code Locally

Explore Storefront Next locally without setting up a B2C Commerce instance or using Business Manager. This procedure uses the default configuration values for the demo instance and isn't for creating your own storefront. Generate the storefront code via the command line using the predefined B2C Commerce demo instance.

## Prerequisites

- Node Package Manager (pnpm) version 10.28 or later. See [Installation](https://pnpm.io/installation) on the pnpm site.
- Node.js version 24.13.0 or later. See [Download Node.js](https://nodejs.org/en/download) on the Node.js site.
- The Storefront Next dependencies are specified in `package.json`. You install them in this quick start by using the `pnpm install` command.

## Steps

1. Create a folder for all your storefront projects and navigate to it.

2. Discover the Storefront Next CLI commands available by typing this command.

   ```
   pnpm dlx @salesforce/storefront-next-dev --help
   ```

   To learn more about each subcommand, type the `-h` or `--help` argument after the command.

3. Create a Storefront Next project by typing this command in the new folder, and then answer the questions to configure your storefront.

   ```
   pnpm dlx @salesforce/storefront-next-dev create-storefront
   ```

   a. Provide a name for your storefront. For example, `my-demo-storefront`.

   b. Select a Storefront Next UI template, for example, `Salesforce B2C Commerce Retail Storefront (Fashion)`. To learn more about the various templates, see [Storefront Next Template Features](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-template-compare.md).

   c. For the extensions, press Enter to accept the selected extensions.

   d. Accept the defaults for the SLAS client ID, organization ID, short code, and site ID. The default values reference the demo B2C Commerce instance.

   **tip:** To use your own B2C Commerce instance, use Business Manager to create your storefront and related resources. See [Create a Storefront in Business Manager](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-quick-start-create-bm.md) or [Create Storefront Next in Business Manager with a GitHub Repository](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-quick-start-create-bm-github.md). To create a SLAS client ID via the CLI, see [Storefront Next](https://salesforcecommercecloud.github.io/b2c-developer-tooling/guide/storefront-next.html) in the Agentic B2C Developer Toolkit documentation on GitHub.

   The command creates a project folder under the current directory with your storefront name, and clones the template into it from the [storefront-next-template](https://github.com/SalesforceCommerceCloud/storefront-next-template/) GitHub repository.

4. Open the project folder in an IDE.

5. (Optional) Verify your configuration in the generated `.env` file. The default values connect to a demo B2C Commerce instance.

6. In a terminal window, go to the storefront folder.

   ```
   cd {project-folder}
   ```

7. Install Storefront Next project dependencies that are specified in `package.json`.

   ```
   pnpm install
   ```

8. Build the storefront.

   ```
   pnpm run build
   ```

9. Run the development server.

   ```
   pnpm run dev
   ```

10. Open the development server URL shown in the output to view the storefront in the browser. For example, the URL with the default port is `http://localhost:5173`.

## Next Steps

- [Customize Your Storefront](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-customize.md)
