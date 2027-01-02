---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cd06c1179868bc6061a44f5256c039241db8cf7154fae1cf29516ad2f3dad673
title: Deployment Properties for Mule Applications
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/ref-deployment.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/ref-deployment
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 509fd7badf650f777efc8aa86de000c394a8070fdea1b5ebf3c934b0281d62d9
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Deployment Properties for Mule Applications

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When deploying a Mule application to CloudHub, Anypoint Code Builder relies on a configuration in
`deploy.json`. Mule applications are integration or implementation projects.

Example:

{ "runtime": "4.7-e-java17", "workerSize": 0.1, "applicationName": "my-integration-app", "workers":
1, "autoStart": true }

The `deploy.json` and `deploy_ch2.json` files contain the following properties for deployments of
Mule applications to CloudHub and CloudHub 2.0, respectively, from Anypoint Code Builder.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Property</th><th>Description</th><th>Host</th></tr></thead><tbody><tr><td><div><div><p><code>runtime</code></p></div></div></td><td><div><div><p>Provides the Mule runtime version used by the project.</p></div></div></td><td><div><div><p>CloudHub or CloudHub 2.0</p></div></div></td></tr><tr><td><div><div><p><code>workersize</code></p></div></div></td><td><div><div><p>Sets the worker memory relative to a single worker or a number of available workers. The default is <code>0.1</code>. For more information, see <a href="https://docs.mulesoft.com/cloudhub/cloudhub-architecture#cloudhub-workers">CloudHub Workers</a> in the CloudHub documentation.</p></div></div></td><td><div><div><p>CloudHub</p></div></div></td></tr><tr><td><div><div><p><code>replicaSize</code></p></div></div></td><td><div><div><p>Sets the replica specific amount of memory capacity and processing power. The default value is <code>0.1</code>. For more information, see <a href="https://docs.mulesoft.com/cloudhub-2/ch2-architecture#cloudhub-2-replicas">CloudHub 2.0 Replicas</a> in the CloudHub 2.0 documentation.</p></div></div></td><td><div><div><p>CloudHub 2.0</p></div></div></td></tr><tr><td><div><div><p><code>applicationName</code></p></div></div></td><td><div><div><p>Provides the hyphenated, lowercase name of the Mule application.</p></div></div></td><td><div><div><p>CloudHub or CloudHub 2.0</p></div></div></td></tr><tr><td><div><div><p><code>workers</code></p></div></div></td><td><div><div><p>Sets the number of Mule runtime instances for running this Mule application. The default is <code>1</code>. For more information, see <a href="https://docs.mulesoft.com/cloudhub/cloudhub-architecture#cloudhub-workers">CloudHub Workers</a> in the CloudHub documentation.</p></div></div></td><td><div><div><p>CloudHub</p></div></div></td></tr><tr><td><div><div><p><code>replicas</code></p></div></div></td><td><div><div><p>Sets dedicated instances of Mule runtime engine for running this Mule application. The default is <code>1</code>. For more information, see <a href="https://docs.mulesoft.com/cloudhub-2/ch2-architecture#cloudhub-2-replicas">CloudHub 2.0 Replicas</a> in the CloudHub 2.0 documentation.</p></div></div></td><td><div><div><p>CloudHub</p></div></div></td></tr><tr><td><div><div><p><code>autoStart</code></p></div></div></td><td><div><div><p>Indicates whether to start the application automatically after the deployment process completes. The default value is <code>true</code>.</p></div></div></td><td><div><div><p>CloudHub or CloudHub 2.0</p></div></div></td></tr><tr><td><div><div><p><code>deploymentModel</code></p></div></div></td><td><div><div><p>Indicates the model by which you want the replicas of your application to be updated or redeployed. The default value is <code>rolling</code>. For more information, see <a href="https://docs.mulesoft.com/cloudhub-2/ch2-update-apps#rolling-update-vs-recreate-deployment-model">Rolling Update vs. Recreate Deployment Model</a> in the CloudHub 2.0 documentation.</p></div></div></td><td><div><div><p>CloudHub 2.0</p></div></div></td></tr><tr><td><div><div><p><code>ObjectStoreV2</code></p></div></div></td><td><div><div><p>Indicates whether Object Store v2 is enabled for this application. The default value is <code>true</code>. For more information, see <a href="https://docs.mulesoft.com/object-store/">Object Store v2 Overview</a></p></div></div></td><td><div><div><p>CloudHub or CloudHub 2.0</p></div></div></td></tr></tbody></table>

## See Also

- [Deploying Mule Apps to CloudHub and CloudHub 2.0](https://docs.mulesoft.com/anypoint-code-builder/int-deploy-mule-apps)
