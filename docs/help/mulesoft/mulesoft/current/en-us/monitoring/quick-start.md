---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 65bfdfb339b3ee07473593e07af03ae95b07b3b0263d2ccb44485c5baa68162d
title: Getting Started with Anypoint Monitoring
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/monitoring/quick-start.md
canonical_url: https://docs.mulesoft.com/monitoring/quick-start
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 52453204f16dd0a6f2f8d81914c23753c263994be3f22436d7c34cfa42cf8f25
description: Get started with MuleSoft Anypoint Monitoring to view metrics, logs, traces, and alerts for Mule apps, APIs, and agentic assets across your Anypoint Platform environments.
products:
  - Monitoring
latest: true
---
---
product: Monitoring
description: Get started with MuleSoft Anypoint Monitoring to view metrics, logs, traces, and alerts for Mule apps, APIs, and agentic assets across your Anypoint Platform environments.
keywords: MuleSoft, Anypoint Monitoring, getting started, quick start, Mule app monitoring, API monitoring, metrics, logs, traces, alerts
---

# Getting Started with Anypoint Monitoring

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Monitoring provides metrics, logs, traces, and alerts for Mule apps, APIs, and agentic
assets deployed across your Anypoint Platform environments.

> [!NOTE] Functional Monitoring is covered in
> [API Functional Monitoring](https://docs.mulesoft.com/api-functional-monitoring/).

## Supported Versions of Mule Runtime Engine

Run your Mule app on a supported Mule runtime version. For supported versions, see
[Mule Runtime Release Notes](https://docs.mulesoft.com/release-notes/mule-runtime/mule-esb).

## Use Anypoint Monitoring

1.  Log in to Anypoint Platform with a user account that has
    [permission to access Anypoint Monitoring content](https://docs.mulesoft.com/monitoring/am-permissions).

2.  Navigate to Anypoint Monitoring:

    Click **Monitoring** from the Anypoint Platform home page or from the **Runtimes** menu in the
    header.

    If you do not find **Monitoring** or are unable to use Anypoint Monitoring, check your
    permissions ([Required Permission](#required_permission)).

3.  From the sidebar, you can find [Anypoint Monitoring features](https://docs.mulesoft.com/monitoring/#features).

## Configurations

Custom dashboards and alerts require configuration before you can use them. For guidance, see:

- [Configuring Custom Dashboards](https://docs.mulesoft.com/monitoring/dashboard-custom-config)

- [Configuring Alerts](https://docs.mulesoft.com/monitoring/alerts-hf)

## Required Permission

[Monitoring permissions](https://docs.mulesoft.com/access-management/permissions-by-product#monitoring) lists user and
administrator permissions.

Typically, administrators set permissions through Access Management. See
[Granting Permissions and Roles to Users](https://docs.mulesoft.com/access-management/users#granting-permissions-and-roles-to-users).

## Enable Anypoint Monitoring on CloudHub

For Anypoint Monitoring to start monitoring your Mule apps, you must deploy them to the appropriate
version of Mule runtime engine. See
[Configure Anypoint Monitoring for Mule Apps (CloudHub)](https://docs.mulesoft.com/monitoring/configure-monitoring-cloudhub).

## Enable Anypoint Monitoring On-Premises

You can [install Anypoint Monitoring](https://docs.mulesoft.com/monitoring/am-installing) on an on-premises server to monitor
applications that are running on that server and managed via Runtime Manager (hybrid apps).

## Access Key Metrics through the Anypoint Monitoring Agent

Access to [Key Metrics in API Manager](https://docs.mulesoft.com/api-manager/latest/analytics-landing-page) relies on the
Anypoint Monitoring agent. The agent is available by default for some Mule app deployment models.
Other models require enablement of Anypoint Monitoring or installation of the agent.

<table><colgroup><col> <col></colgroup><thead><tr><th>Mule App Deployment Model</th><th>Action</th></tr></thead><tbody><tr><td><p>CloudHub 1.0</p></td><td><p>Enable Anypoint Monitoring for your Mule Apps. See <a href="https://docs.mulesoft.com/monitoring/configure-monitoring-cloudhub">Setting Up Monitoring for CloudHub Deployments</a>.</p></td></tr><tr><td><p>CloudHub 2.0</p></td><td><p>No action is required. Key Metrics and Anypoint Monitoring are available by default.</p></td></tr><tr><td><p>Runtime Fabric</p></td><td><p>No action is required. Key Metrics and Anypoint Monitoring are available by default. See also, <a href="https://docs.mulesoft.com/monitoring/monitor-applications-on-rtf">Setting Up Monitoring for Runtime Fabric Deployments</a> and <a href="https://docs.mulesoft.com/monitoring/monitor-applications-on-rtf#supported-versions-of-mule-runtime-engine">Supported Versions of Mule Runtime Engine</a>.</p><p><a id="hybrid"></a></p></td></tr><tr><td><p>Hybrid Deployments</p></td><td><p>Install the Anypoint Monitoring agent. See <a href="https://docs.mulesoft.com/monitoring/am-installing">Setting Up Monitoring for Hybrid Deployments</a>. If you proxy your monitoring data as it leaves the data center, you must configure the Anypoint Monitoring agent to communicate through the proxy. See <a href="https://docs.mulesoft.com/monitoring/am-installing#proxy-settings">Proxy Settings</a>.</p></td></tr><tr><td><p>Standalone Deployments On-Prem</p></td><td><p>Key Metrics are not supported because standalone deployments are not managed in Anypoint Platform. If you require Key Metrics, convert your standalone deployment to a hybrid deployment (see <a href="https://docs.mulesoft.com/runtime-manager/servers-create">Add Servers to Runtime Manager</a>), and install the Anypoint Monitoring agent (see Hybrid Deployments).</p></td></tr></tbody></table>

## See Also

- [Anypoint Monitoring Settings](https://docs.mulesoft.com/monitoring/monitoring-settings-page)

- [Configure Anypoint Monitoring for Mule Apps](https://docs.mulesoft.com/monitoring/configure-monitoring-cloudhub)

- [Install Anypoint Monitoring On-Premises](https://docs.mulesoft.com/monitoring/am-installing)

- [Create a Monitor](https://docs.mulesoft.com/api-functional-monitoring/afm-create-monitor)
