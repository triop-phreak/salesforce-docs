---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6596031eb5fa02237a01645482b20088d95742c0cf79109e409e74d814d2a6dc
title: Deploying Mule Apps to CloudHub and CloudHub 2.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/int-deploy-mule-apps.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/int-deploy-mule-apps
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9049c7bc88abfcfe18b67a8159387b5ff86893f4e8d24e549d016c5d79f3a3e6
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Deploying Mule Apps to CloudHub and CloudHub 2.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can use Anypoint Code Builder to deploy your Mule application to CloudHub.

> [!NOTE] To deploy to Anypoint Platform Private Cloud Edition, export a deployable JAR and upload
> it to a hybrid server in Runtime Manager. `MuleSoft: Deploy to CloudHub` deploys to CloudHub or
> CloudHub 2.0. See [start-acb-pce.adoc#deploy-to-pce](https://docs.mulesoft.com/anypoint-code-builder/start-acb-pce#deploy-to-pce).

## Before You Begin

- [Set up and access Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb).

- [Create an integration](https://docs.mulesoft.com/anypoint-code-builder/int-create-integrations).

- Install a REST client, such as Postman or AdvancedRestClient.

## Deploy an App to CloudHub or CloudHub 2.0

When you deploy an application to CloudHub or CloudHub 2.0, Anypoint Code Builder configures a
default `deploy.json` or `deploy_ch2.json` file in your `src/main/resources` directory. If you
intend to configure properties at deployment time, for example, to
[create secure properties](https://docs.mulesoft.com/anypoint-code-builder/int-create-secure-configs), Anypoint Code Builder prompts you to modify
`deploy.json` or `deploy_ch2.json` during the deployment process.

> [!NOTE] For CloudHub 2.0 deployments, you must update your `pom.xml` file:
>
> - Modify `groupId` to match your Anypoint Platform business group (organization) ID.
>
>   For more information, see
>   [Finding your Business Group ID](https://docs.mulesoft.com/access-management/managing-business-groups#find-business-group-id).
>
> - Remove the `-SNAPSHOT` suffix from `version`.
>
> - Increment `version` when redeploying.

To deploy your app to CloudHub or CloudHub 2.0:

1.  Open any configuration XML file for the Mule app to deploy.

2.  Click the ![](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-deploy.png) (**Deploy to CloudHub**) icon.

    Alternatively, open the Command Palette and select `MuleSoft: Deploy to CloudHub`.

3.  If prompted, click **Allow** to allow sign in using Anypoint Platform and select the business
    group.

4.  Select a Business Group to use for deployment.

5.  When prompted via the VS Code command palette, select the deployment target: **CloudHub 2.0** or
    **CloudHub 1.0**.

    If you select CloudHub 2.0, you are prompted to select the space to deploy your application, for
    example: “myprivspace”.

    If the project doesn’t already have a `deploy.json` or `deploy_ch2.json` file, Anypoint Code
    Builder indicates that a deployment configuration file has been created and opens it for you to
    review, for example:

    ![Review deploy.json file](/mulesoft/current/en-us/anypoint-code-builder/_images/int-deploy-json-desktop.png)

    For applications deployed to CloudHub 2.0, ensure that the deploy\_ch2.json file contains the
    value for the deployment model. You can set this to the default value of **rolling**.

    The `applicationName` property defines part of the URL that you use to access your application
    on CloudHub.

    This name must be unique across all applications deployed to CloudHub.

6.  After reviewing the deployment configuration, click **Deploy** to deploy the application to
    CloudHub or CloudHub 2.0. The VS Code status bar shows the progress of the deployment.

7.  At the prompt, select the environment to deploy to.

    Anypoint Code Builder packages the application and deploys it to CloudHub or CloudHub 2.0. The
    Output panel opens with **Mule Maven Output** selected:

    ![Output panel with Mule Maven Output selected](/mulesoft/current/en-us/anypoint-code-builder/_images/int-deploy-output.png)

8.  After deployment completes, click **Open in Runtime Manager**.

    Your app opens in Runtime Manager in Anypoint Platform.

    The domain name of the application varies, but it follows a similar structure such as:
    `app-with-40-schedulers.us-w1.cloudhub.io`.

9.  Open your preferred REST client and make a GET request to the domain name as displayed in
    Runtime Manager, for example, `http://app-with-100-schedulers.us-w1.cloudhub.io/api/flights`.

## Change a Value in deploy.json

Use auto-complete to select a preconfigured value in `deploy.json` or `deploy_ch2.json`.

1.  Open `deploy.json` or `deploy_ch2.json` from the Explorer.

    The file is located in the project’s `src/main/resources` directory. The file opens to a
    **deploy.json** or **deploy.json\_ch2** tab.

2.  In `deploy.json` or `deploy_ch2.json`, highlight the value to update.

3.  Press Ctrl+Space.

4.  Select a different value.

## Deployment Properties

The `deploy.json` and `deploy_ch2.json` files contain the following properties for deployments of
Mule applications to CloudHub and CloudHub 2.0, respectively, from Anypoint Code Builder.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Property</th><th>Description</th><th>Host</th></tr></thead><tbody><tr><td><div><div><p><code>runtime</code></p></div></div></td><td><div><div><p>Provides the Mule runtime version used by the project.</p></div></div></td><td><div><div><p>CloudHub or CloudHub 2.0</p></div></div></td></tr><tr><td><div><div><p><code>workersize</code></p></div></div></td><td><div><div><p>Sets the worker memory relative to a single worker or a number of available workers. The default is <code>0.1</code>. For more information, see <a href="https://docs.mulesoft.com/cloudhub/cloudhub-architecture#cloudhub-workers">CloudHub Workers</a> in the CloudHub documentation.</p></div></div></td><td><div><div><p>CloudHub</p></div></div></td></tr><tr><td><div><div><p><code>replicaSize</code></p></div></div></td><td><div><div><p>Sets the replica specific amount of memory capacity and processing power. The default value is <code>0.1</code>. For more information, see <a href="https://docs.mulesoft.com/cloudhub-2/ch2-architecture#cloudhub-2-replicas">CloudHub 2.0 Replicas</a> in the CloudHub 2.0 documentation.</p></div></div></td><td><div><div><p>CloudHub 2.0</p></div></div></td></tr><tr><td><div><div><p><code>applicationName</code></p></div></div></td><td><div><div><p>Provides the hyphenated, lowercase name of the Mule application.</p></div></div></td><td><div><div><p>CloudHub or CloudHub 2.0</p></div></div></td></tr><tr><td><div><div><p><code>workers</code></p></div></div></td><td><div><div><p>Sets the number of Mule runtime instances for running this Mule application. The default is <code>1</code>. For more information, see <a href="https://docs.mulesoft.com/cloudhub/cloudhub-architecture#cloudhub-workers">CloudHub Workers</a> in the CloudHub documentation.</p></div></div></td><td><div><div><p>CloudHub</p></div></div></td></tr><tr><td><div><div><p><code>replicas</code></p></div></div></td><td><div><div><p>Sets dedicated instances of Mule runtime engine for running this Mule application. The default is <code>1</code>. For more information, see <a href="https://docs.mulesoft.com/cloudhub-2/ch2-architecture#cloudhub-2-replicas">CloudHub 2.0 Replicas</a> in the CloudHub 2.0 documentation.</p></div></div></td><td><div><div><p>CloudHub</p></div></div></td></tr><tr><td><div><div><p><code>autoStart</code></p></div></div></td><td><div><div><p>Indicates whether to start the application automatically after the deployment process completes. The default value is <code>true</code>.</p></div></div></td><td><div><div><p>CloudHub or CloudHub 2.0</p></div></div></td></tr><tr><td><div><div><p><code>deploymentModel</code></p></div></div></td><td><div><div><p>Indicates the model by which you want the replicas of your application to be updated or redeployed. The default value is <code>rolling</code>. For more information, see <a href="https://docs.mulesoft.com/cloudhub-2/ch2-update-apps#rolling-update-vs-recreate-deployment-model">Rolling Update vs. Recreate Deployment Model</a> in the CloudHub 2.0 documentation.</p></div></div></td><td><div><div><p>CloudHub 2.0</p></div></div></td></tr><tr><td><div><div><p><code>ObjectStoreV2</code></p></div></div></td><td><div><div><p>Indicates whether Object Store v2 is enabled for this application. The default value is <code>true</code>. For more information, see <a href="https://docs.mulesoft.com/object-store/">Object Store v2 Overview</a></p></div></div></td><td><div><div><p>CloudHub or CloudHub 2.0</p></div></div></td></tr></tbody></table>

## See Also

- [Deploy to CloudHub](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)

- [Deploying Apps to CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-deploy)

- [Anypoint Runtime Manager](https://docs.mulesoft.com/runtime-manager/)
