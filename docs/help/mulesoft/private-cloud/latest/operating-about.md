---
product: Anypoint Platform Private Cloud Edition
version: 4.3
is-latest-version: true
---

# Managing Anypoint Platform PCE

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After your installation is complete, your instance of Anypoint Platform Private Cloud Edition
(Anypoint Platform PCE) is ready to use.

## Users Using Anypoint Platform PCE

Ensure that users registered in your external identity service have access to your Anypoint Platform
[organization](../../access-management/managing-business-groups).

You can also [register servers](../../runtime-manager/managing-servers) so that you can then
[deploy to them](../../runtime-manager/deploying-to-your-own-servers), and so on.

## Mule Developers Using Anypoint Studio

Mule app developers in your organization who create Mule apps through the
[Anypoint Studio](../../studio/) IDE must set up their editors so the Mule apps interface with your
locally installed Anypoint Platform rather than the default cloud Anypoint Platform. See
[Deploying Mule Applications to Anypoint Platform PCE](deploy-apps).

## Mule Developers Using Anypoint Code Builder

Mule app developers in your organization who create Mule apps through
[Anypoint Code Builder](../../anypoint-code-builder/start-acb-desktop) must connect VS Code to your
Anypoint Platform PCE control plane, then package and deploy applications to Runtime Manager. See
[Deploying Mule Applications to Anypoint Platform PCE](deploy-apps).

## Manage Anypoint Platform PCE

The following topics describe how to manage Anypoint Platform PCE:

- [Backing up and restoring for Anypoint Platform PCE](backup-and-disaster-recovery)

- [Allowing addresses for API Platform proxies](config-add-proxy-allowlist)

- [Uploading custom policies and publish assets to exchange using the Maven client](custom-policies)

- [Adding Compatible Java Versions for Assets Using the Maven Client](adding-compatible-java-versions-using-the-maven-client)

- [Configuring Anypoint Studio for Anypoint Platform PCE](config-studio)

- [Deploying Mule Applications to Anypoint Platform PCE](deploy-apps)

- [Configuring Anypoint Code Builder for Anypoint Platform PCE](config-code-builder)

- [Deploying Mule Applications Using Anypoint Code Builder](deploy-apps-code-builder)

- [Analyzing Business and API Data Using ELK](operating-about)

- [Troubleshooting Mule Runtime Engine Registration](register-server)

- [Updating Nodes](restarting-a-node)

## See Also

- [Installing or Upgrading Anypoint Platform Private Cloud Edition (Anypoint Platform PCE)](install-workflow)

- [Configuring Anypoint Platform PCE](config-workflow)
