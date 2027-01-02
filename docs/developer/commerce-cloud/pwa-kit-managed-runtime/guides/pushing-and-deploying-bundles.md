---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3347671032788344e3d9197cbdc440948aa1d5b617b456fd6504b42923a57bc
title: Deploy Your Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/pushing-and-deploying-bundles.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/pushing-and-deploying-bundles.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 780bdf68b510fb3081166d6743c4f2b47bd40e3b25ddb00a2542bd8563f90a59
products:
  - B2C Commerce
---
# Deploy Your Code

To run your commerce application on Managed Runtime, you must first push a code bundle and deploy it to a target environment.

**note:** You can also upload and deploy bundles with the B2C CLI or SCAPI.
For a complete list of the `mrt bundle` deployment commands, see [Bundle Commands](https://salesforcecommercecloud.github.io/b2c-developer-tooling/cli/mrt.html#bundle-commands). To set up and configure authorization for the B2C CLI, see [Set Up the B2C CLI](https://developer.salesforce.com/docs/commerce/sfnext/guides/sfnext-mrt-cli.md#set-up-the-b2c-cli).
For more information about the SCAPI deployment endpoints, see [Automate Storefront Administration with APIs](https://developer.salesforce.com/docs/commerce/sfnext/guides/sfnext-mrt-api.md).

In this example, the bundle is created and deployed for the specified project ID and environment.

```
npx @salesforce/b2c-cli mrt bundle deploy -p {mrt-project-id} -e {target-env} --message "Test Release"
```

This guide shows you how to:

- Set up your API key.
- Use a command-line script to push a bundle to Managed Runtime.
- Use the Runtime Admin web application to deploy a bundle to the production environment.

**important:** Before you can use Managed Runtime and Runtime Admin, ask your B2C Commerce administrator to add one of these roles to your account in Account Manager: **Managed Runtime User** or **Managed Runtime Admin**.


## Save Your Credentials

**note:** If you already have a `.mobify` file in your home directory, you can skip this section.

Before you can push a bundle, you must first authorize your computer.

Start the authorization process by looking up your personal API key:

1.  Log in to [Runtime Admin](https://runtime.commercecloud.com/).
2.  Click the user profile icon (top right) and click [Account Settings](https://runtime.commercecloud.com/account/settings).
3.  Scroll down to the section called **API Key** and look for **Personal API Key.**
    - If you haven't yet created an API key, click the **Generate** link.
    - If you already have an API key, click the **Reset** link and click **Reset my API Key** when asked for confirmation.
4.  Copy the command to use your API key.
    For more information, see [Managed Runtime API Key](https://salesforcecommercecloud.github.io/b2c-developer-tooling/guide/authentication.html#managed-runtime-api-key) in the Agentic B2C Developer Toolkit.

_For security, when you return to the Account Settings page, the API key isn’t displayed in full, so you must reset it to copy the full text of the API key again._

From the command line, go to your PWA Kit project directory and run the command that you copied.

Run the command again on any other computers that you want to use for pushing bundles.

## Push a Bundle

Pushing a bundle involves running a script that packages up your code into a Webpack bundle and uploads it to the Runtime Manager.

**important:** Instead of deploying a bundle using the command line, use SCAPI. See [B2C Commerce API: Deployments](https://developer.salesforce.com/docs/commerce/commerce-api/references/deployments?meta=Summary).

### Verify Project Configuration

Before pushing your first bundle, verify that the `package.json` file in your PWA Kit project directory is configured correctly:

1.  Log in to [Runtime Admin](https://runtime.commercecloud.com/).
2.  Click the name of your project.
3.  From the left navigation, click **Project Settings**.
4.  Copy the **Project ID** string. Example: `my-project`.
5.  Paste it into the `name` field in `package.json.`

### Configure Environment Proxies

To ensure that your bundle works correctly when deployed, you must [set your proxies on your environment in Runtime Admin](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/proxying-requests.md#configure-managed-runtime-environments).

### Configure Environment Variables

If you are using a SLAS private client, you must set the client secret via an [environment variable](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/use-a-slas-private-client.md#set-environment-variables).

**note:** Projects generated from PWA Kit 3.5 and above will be configured to use a SLAS private client by default.

To learn more about using SLAS private clients, see [Using A Slas Private Client](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/use-a-slas-private-client.md).

### Run the Push Script

To push a bundle, go to the command line and run the following command from your project directory:

```bash
npm run push -- -m "Message to help you recognize this bundle"
```

For a list of other options you can supply to the push script, run `npm run push -- --help`.

## Troubleshoot Bundle Push Errors

When a bundle is successfully pushed, the message `Beginning upload…` appears in the terminal followed by the message `Bundle Uploaded!`.

If something went wrong, look for one three possible error messages (based on HTTP response status codes) in your terminal after the `Beginning upload…` message.

Here’s how to troubleshoot each error message.

### HTTP 404 Error

An `HTTP 404` error is returned in the terminal when a project does not exist with the name specified in `package.json` or when you are not authorized to change the project.

To fix the error:

1.  Repeat the steps to push a bundle and make sure that the email address and API key settings you pass to the push script match the settings in Runtime Admin.
2.  Verify that your project appears on the Runtime Admin home page under **Projects**.
    - If your project does not appear, contact support to make sure that the project has been created and that you have been granted access to it as a team member
3.  Open the project on Runtime Admin.
4.  From the left navigation, click **Project Settings**.
5.  Copy the **Project ID** string. Example: `my-project`.
6.  Open the `package.json` inside your project directory.
7.  Verify that the values for `name` and `projectSlug` both match the project ID string that you copied.

### HTTP 401 Error

An `HTTP 401` error is returned in the terminal when you do not have permission to push bundles. To fix this error, contact your B2C Commerce Account Manager administrator and ask to have your permission elevated to include pushing bundles.

### HTTP 413 Error

An `HTTP 413` error is returned in the terminal when your bundle is too large. The maximum size for bundles is 400 MB and the maximum size of all `ssr_only` and `ssr_shared` files within the bundle is 247 MB. To fix this error, check the size of your bundle by inspecting the build folder within your project. If your project is nearing the maximum size or has already exceeded it, here’s what you can do to reduce it:

- Remove unused assets
- Remove unnecessary assets
- Scale down images

After reducing the size of your project files, try pushing the bundle again.

### HTTPS Errors

HTTPS errors can occur when your local computer or network proxies like a corporate VPN or firewall have not been configured to communicate with Managed Runtime's API, hosted at cloud.mobify.com.

These errors may include messages like `unable to get local issuer certificate` or `self signed certificate in certificate chain`.

To resolve these errors, work with your corporate IT team to configure your Node.js installation for your corporate network environment.

## Deploy a Bundle

After you’ve successfully pushed a bundle, you can deploy it to a target environment.

For any site that uses PWA Kit and Managed Runtime, you can only designate **one bundle at a time** as deployed for each environment. By default, every project comes with a single environment, called `production`. You can create more environments using Runtime Admin or the Managed Runtime API.

To deploy a bundle:

1.  Log in to [Runtime Admin](https://runtime.commercecloud.com/).
2.  Click the name of your project.
3.  Under **Environments**, click the name of the environment that you want to deploy to (example: **Production**).
4.  Under **Bundles**, click the **Deploy** button next to the bundle.
5.  Click **Confirm Deploy**.
6.  Wait until the deployment is complete.

When deployment has successfully completed, the bundle appears underneath the heading **Deployed Bundle**.

**note:** For your first deployment to a new environment, the process can take up to an hour to complete. Subsequent deployments take around a minute, unless changes to the CDN are required. A CDN change takes around 15 minutes and is required when the deployment contains changes to the request processor or proxy configuration.

## Troubleshoot Bundle Deployment Errors

### Duplicate Proxy Path

Deployment fails with this error:

`Cannot deploy bundle to target: proxy config path '<path>' would be used more than once.`

Managed Runtime combines the proxy paths in the bundle with the proxy paths on the target environment. The check reads `ssrParameters.proxyConfigs` from the bundle's configuration files, including `config/default.js`, even when an environment-specific configuration file is present. Deployment stops when `<path>` appears in both lists, or when the same path occupies a different position in each list. Managed Runtime stores each proxy by its position in the list.

To fix the error:

1. Remove the duplicate path from the bundle or from the environment. If the environment is the source of truth, delete `proxyConfigs` from `config/default.js` and from any other bundle configuration file that lists that path. Push a new bundle, and deploy it again.
2. If you keep the path in both places, list the same proxy paths in the same order in the bundle and on the environment. Push a new bundle if you changed the bundle, and deploy again.

See [Configure Proxy Paths](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/proxying-requests.md#configure-proxy-paths.md).
