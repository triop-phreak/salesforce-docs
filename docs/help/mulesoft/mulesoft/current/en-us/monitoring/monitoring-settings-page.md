---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b1b48aec437c46bb08e928c64e363e7705a458a05af089e05e6e5d80c8c32983
title: Managing Anypoint Monitoring Settings
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/monitoring/monitoring-settings-page.md
canonical_url: https://docs.mulesoft.com/monitoring/monitoring-settings-page
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aa374f4100d9764b4be81ea2c3074bb8a107f38b1cffcfdf5b945fd9c13055fb
description: Manage CloudHub and hybrid deployment settings in MuleSoft Anypoint Monitoring, including agent installation, enabling or disabling monitoring for apps, and path normalization configuration.
products:
  - Monitoring
latest: true
---
---
product: Monitoring
description: Manage CloudHub and hybrid deployment settings in MuleSoft Anypoint Monitoring, including agent installation, enabling or disabling monitoring for apps, and path normalization configuration.
keywords: MuleSoft, Anypoint Monitoring, settings, CloudHub settings, hybrid settings, monitoring configuration, agent installation, deployment settings
---

# Managing Anypoint Monitoring Settings

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the Settings page in Anypoint Monitoring to install the monitoring agent, enable or disable
monitoring for CloudHub apps, and configure path normalization.

- Find the instructions to install Anypoint Monitoring on an on-premises server to monitor Mule
  applications running on that server.

- Enable (or disable) monitoring for applications running on Mule.

## Access the Settings Page

To access the **Settings** page, you must have the Anypoint Monitoring User and the Runtime
Manager - Read Applications permissions. See
[Granting Permissions and Roles to Users](https://docs.mulesoft.com/access-management/users#granting-permissions-and-roles-to-users).

1.  Log in to Anypoint Platform with a user account that has
    [permission to access Anypoint Monitoring content](https://docs.mulesoft.com/monitoring/am-permissions).

2.  Navigate to Anypoint Monitoring:

    Click **Monitoring** from the Anypoint Platform home page or from the **Runtimes** menu in the
    header.

3.  In the sidebar, click **Settings**.

4.  To monitor applications deployed to a local server, select **Hybrid**, and follow the procedure
    to install Anypoint Monitoring agent from the latest version of the agent’s installer in
    `am.zip`.

5.  To enable (or disable) monitoring for apps deployed to CloudHub, select **CloudHub**.

> [!NOTE] Anypoint Monitoring is enabled by default for all CloudHub 2.0 applications.

## See Also

- [Install Anypoint Monitoring On-Premises](https://docs.mulesoft.com/monitoring/am-installing)

- [Configure Anypoint Monitoring for Mule Apps](https://docs.mulesoft.com/monitoring/configure-monitoring-cloudhub)
