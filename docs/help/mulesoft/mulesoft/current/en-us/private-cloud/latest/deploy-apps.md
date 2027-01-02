---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0601e35da0a634b0bfedfdd64755b77b7bd7e2a66df04944eda6494a8008a93c
title: Deploying Mule Applications to Anypoint Platform PCE
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/latest/deploy-apps.md
canonical_url: https://docs.mulesoft.com/private-cloud/latest/deploy-apps
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1b09649b96ce7007fa10bc88b2aa6abedb1b39f84c4f7dfaddc714f08952b295
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.3"
latest: true
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.3
is-latest-version: true
---

# Deploying Mule Applications to Anypoint Platform PCE

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After you install Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) and register your
hybrid servers, you can deploy Mule applications to those servers through Runtime Manager.

Before you deploy, ensure that:

- Your servers are registered and running in Runtime Manager. See
  [About Servers, Server Groups, and Clusters](https://docs.mulesoft.com/runtime-manager/managing-servers).

- Your IDE is configured to use your Anypoint Platform PCE control plane rather than the default
  cloud Anypoint Platform.

You can develop and package applications with either Anypoint Code Builder or Anypoint Studio, then
deploy them to Anypoint Platform PCE.

## Deploy Using Anypoint Code Builder

Use Anypoint Code Builder in VS Code to develop, package, and deploy Mule applications to Anypoint
Platform PCE. You can follow the standard Anypoint Code Builder documentation without MuleSoft
Vibes. MuleSoft Vibes is optional.

- [Configuring Anypoint Code Builder for Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/config-code-builder)

- [Deploying Mule Applications Using Anypoint Code Builder](https://docs.mulesoft.com/private-cloud/latest/deploy-apps-code-builder)

## Deploy Using Anypoint Studio

Configure Anypoint Studio to connect to your Anypoint Platform PCE instance, then package your
application and deploy it to a hybrid server in Runtime Manager:

- [Configuring Anypoint Studio for Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/config-studio)

- [Export a Studio Project to a Deployable Mule Application](https://docs.mulesoft.com/studio/import-export-packages)

- [Deploying to Your Own Servers](https://docs.mulesoft.com/runtime-manager/deploying-to-your-own-servers)

> [!NOTE] Anypoint Studio’s **Deploy to CloudHub** option targets CloudHub and does not deploy
> applications to Anypoint Platform PCE hybrid servers. For PCE, export a deployable JAR and upload
> it in Runtime Manager.

## See Also

- [Managing Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/operating-about)

- [Deploying to Your Own Servers](https://docs.mulesoft.com/runtime-manager/deploying-to-your-own-servers)

- [Troubleshooting Mule Runtime Engine Registration](https://docs.mulesoft.com/private-cloud/latest/register-server)
