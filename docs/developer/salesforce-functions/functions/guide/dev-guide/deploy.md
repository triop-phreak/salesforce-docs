---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 615259b449817a33e7c08e5bca668994697ee41a2f1805fd117ebe953866e8e5
title: Deploy a Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-functions/functions/guide/dev-guide/deploy.md
canonical_url: https://developer.salesforce.com/docs/platform/functions/guide/deploy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6d77f9316e789f15d3f024df7eab639ce3e96bd32cbfaa6b7f862dafdbd5530
products:
  - Salesforce Platform
---
# Deploy a Function

Functions get deployed as part of a DX project. A project can have one or more functions, along with org configurations like permission sets, and Apex code for invocation. The project can also include flows, lightning web components, and other kinds of force app elements. When you deploy your project, you'll deploy your org changes to your org, as usual, but the functions in your project get deployed to a compute environment that you create.

If you haven't deployed to your org before, you'll need to do the following configuration steps before deploying to Salesforce Functions:

- Connect your Dev Hub org with your Salesforce Functions account (once).
- Connect your CLI session with your Salesforce org and Functions accounts (once per CLI session).
- Create scratch or sandbox orgs from your Dev Hub org as needed.
- Set up the Functions permission set in your project with object permissions that your function needs. Push this permission set to your scratch org or sandbox org (as needed based on what org resources your function needs permission to).
- Create a compute environment that's associated with the org you're planning to deploy to (once per function and org combination).
- Add your Salesforce Functions project to git and commit changes.

After completing these steps, you can deploy your function (and Functions permission set changes, and Apex class changes, if needed) as many times as you need to.

## Log In to Your Dev Hub Org

If you have not already logged in to your Dev Hub org, log in and set it as your default Dev Hub.

```sh
sf org login web --alias Bob_DevHub --set-default-dev-hub
```

See [Enable Functions on Dev Hub Orgs](https://developer.salesforce.com/docs/platform/functions/configure_your_org.md) for the steps to enable Functions in your Dev Hub org.

## Connect Your CLI Environment to Salesforce Functions

You also need to connect your CLI session to the same Salesforce Functions account you connected your Dev Hub org to. Once you’ve done this, any CLI commands that communicate with Salesforce Functions will use this authenticated session. To connect your CLI session use the following command:

```sh
sf login functions
```

This command opens a browser page where you can log in to your Salesforce Functions account using the same credentials you used to connect your org.

**note:** This connection can expire after 8 hours and may need to be re-established by running `sf login functions` again

## Create the Compute Environment

A Salesforce Functions compute environment is where your functions get deployed and run. Before you can deploy, you need a compute environment associated with your org. See [Create Compute Environment for Org](https://developer.salesforce.com/docs/platform/functions/guide/manage-envs.md) for the steps to create a compute environment associated with your org.

## Commit Project Changes to git

Before you deploy, make sure to commit your latest project changes to git. See [Add Project to git](https://developer.salesforce.com/docs/platform/functions/guide/develop.md#add-project-to-git) for more details on tracking your project changes with git.

## Deploy to the Salesforce Functions Compute Environment

To deploy your Salesforce Functions project, first change to the root directory of your DX project. Then use `sf deploy functions` with the org alias that fits your use case (scratch, sandbox, or production org). Note that the org must be already associated with a compute environment, otherwise the deploy will not succeed.

```sh
sf deploy functions -o MyOrgAlias
```

The deploy command will build and deploy your function to your compute environment and configure the function to be public. It can take several minutes to deploy your functions to Salesforce Functions.

**note:** Your function code must be committed to git before you deploy, as the deploy will use the latest committed code from the current git branch.



## Note Deployment Considerations

Initial deployments can take longer because you are uploading the full container image. Be aware of any network bandwidth restrictions (e.g. VPN or network security restrictions) you might have before deploying your functions.
