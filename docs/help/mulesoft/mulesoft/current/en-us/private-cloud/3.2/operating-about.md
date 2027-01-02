---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5892e4e37dde7604308f332ea1eac76b1fc3d8a79818aadcffb1bca25702b672
title: Managing Anypoint Platform PCE
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/3.2/operating-about.md
canonical_url: https://docs.mulesoft.com/private-cloud/3.2/operating-about
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 69f9c65f4a0ae67e8a7e630c9ff10cb8d81d2a2dcaf3e9e6b60d46b6466666bd
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
---
product: Anypoint Platform Private Cloud Edition
version: 3.2
---

# Managing Anypoint Platform PCE

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After your installation is complete, your instance of Anypoint Platform Private Cloud Edition
(Anypoint Platform PCE) is ready to use. Users registered in your external identity service should
have access to your Anypoint platform
[organization](https://docs.mulesoft.com/access-management/managing-business-groups). As an admin, you can add
[roles](https://docs.mulesoft.com/access-management/roles) to these users.

You can also [register servers](https://docs.mulesoft.com/runtime-manager/managing-servers) so that you can then
[deploy to them](https://docs.mulesoft.com/runtime-manager/deploying-to-your-own-servers), and so on.

Mule app developers in your organization who create Mule apps through the
[Anypoint Studio](https://docs.mulesoft.com/studio/) IDE must set up their editors so the Mule apps interface with your
locally installed Anypoint Platform rather than the default cloud Anypoint Platform.

The following topics describe how to manage Anypoint Platform PCE after installation and
configuration is complete:

- Close port 61009 in the cluster security group. If you are using AWS, you can use the AWS
  Management Console to do this.

- [Configure Backup and Restore for Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/3.2/backup-and-disaster-recovery)

- [Ops Center](https://docs.mulesoft.com/private-cloud/3.2/managing-via-the-ops-center)

- [Add a Product License Using Ops Center](https://docs.mulesoft.com/private-cloud/3.2/ops-center-update-lic)

- [Setup Alerts for CPU and Memory Usage](https://docs.mulesoft.com/private-cloud/3.2/config-alerts)

- [Allow Addresses for API Platform Proxies](https://docs.mulesoft.com/private-cloud/3.2/config-add-proxy-allowlist)

- [Upload Custom Policies and Publish Assets to Exchange Using the Maven Client](https://docs.mulesoft.com/private-cloud/3.2/custom-policies)

- [Configure Anypoint Studio for Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/3.2/config-studio)

- [Update Nodes](https://docs.mulesoft.com/private-cloud/3.2/restarting-a-node)

- [Analyze Business and API Data Using ELK](https://docs.mulesoft.com/private-cloud/3.2/ext-analytics-elk)

- [Troubleshoot Mule Runtime Engine Registration](https://docs.mulesoft.com/private-cloud/3.2/register-server)
