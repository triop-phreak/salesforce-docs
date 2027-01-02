---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 27ec17e79bf8e84c36ae0c4b953957554903c7d9ddfc3241a044f36cada8fbb1
title: Anypoint Monitoring on Anypoint Platform PCE
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/3.2/anypoint-monitoring.md
canonical_url: https://docs.mulesoft.com/private-cloud/3.2/anypoint-monitoring
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d3c63bbc9b35c56377f4782a35fb112a8edf0f915fee231ecf2650b0dcc55285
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

# Anypoint Monitoring on Anypoint Platform PCE

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) includes support for Anypoint
Monitoring. Anypoint Monitoring is a suite of tools that provides feedback from Mule flows and
components in your application network.

Anypoint Monitoring is an add-on to Anypoint Platform PCE. To use Anypoint Monitoring with Anypoint
Platform PCE, contact MuleSoft Professional Services.

Using Anypoint Monitoring with Anypoint Platform PCE requires the "Monitoring for On-Premises
Management" subscription. This subscription entitles you to use two monitoring instances. A
monitoring instance is an implementation of the 3-node Anypoint Monitoring configuration described
in [Supported Configurations for Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/3.2/supported-cluster-config). Each monitoring
instance is dedicated to a single Anypoint Platform PCE installation.

To use Anypoint Monitoring with more than two Anypoint Platform PCE installations, you must purchase
additional monitoring subscriptions. Contact MuleSoft Professional Services for more information.

## Supported Anypoint Monitoring Features

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Feature</th><th>Gold and Platinum Subscription Features</th><th>Titanium Subscription Features</th><th>Anypoint Platform PCE Features</th></tr></thead><tbody><tr><td><p>Dedicated infrastructure for data processing and storage</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p>Custom metrics</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td colspan="4"><p><strong>Built-in Application Dashboards</strong></p></td></tr><tr><td><p>More than 80 out-of-the-box charts covering metrics in the following categories: Overview, Inbound, Outbound, Performance, Failures, JVM, and Infrastructure</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p>Advanced metrics for Inbound and Outbound charts</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p>Flows charts</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p>Connectors charts</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p>Anypoint Visualizer application network integration</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/monitoring/am-faq#data-retention-and-aggregation">Data retention</a> for more than 30 days</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td colspan="4"><p><strong>Built-in API Dashboards</strong></p></td></tr><tr><td><p>16 out-of-the-box charts covering metrics in the following categories: Overview, Requests, Failures, Performance, and Client Application</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/monitoring/am-faq#data-retention-and-aggregation">Data retention</a> for more than 30 days</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td colspan="4"><p><strong>Custom Dashboards</strong></p></td></tr><tr><td><p>Basic mode</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p>Advanced mode</p></td><td><p>Yes, with limited functionality</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p>Advanced mode with additional features</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td colspan="4"><p><strong>Alerts</strong></p></td></tr><tr><td><p>Basic alerts</p></td><td><p>Yes</p></td><td><p>Yes, with <a href="https://docs.mulesoft.com/monitoring/am-faq#data-retention-and-aggregation">higher limits</a></p></td><td><p>Yes (Applications)</p></td></tr><tr><td><p>Advanced alerts</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>Yes (Applications and API)</p></td></tr><tr><td colspan="4"><p><strong>Log Management</strong></p></td></tr><tr><td><p>Log search</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>No</p></td></tr><tr><td><p>Log points</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>No</p></td></tr><tr><td><p>Raw data</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>No</p></td></tr><tr><td colspan="4"><p><strong>Additional Anypoint Monitoring features</strong></p></td></tr><tr><td><p>Anypoint Monitoring Archive API</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>No</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/api-functional-monitoring/">API Functional Monitoring</a><br></p></td><td><p>No</p></td><td><p>No</p></td><td><p>No</p></td></tr><tr><td><p>Reports</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td colspan="4"><p><strong>Enhanced Support</strong></p></td></tr><tr><td><p>Enhanced Support</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>No</p></td></tr></tbody></table>

### Unsupported Anypoint Monitoring Features

Anypoint Platform PCE does not the support the following Anypoint Monitoring features:

- Support for Mule 3.8.x

- Log management

  As an alternative, use your server’s logging capabilties or a third-party vendor like Splunk.

- Increased storage capacity

  This capacity is not required because the Archive API is not supported.

- Archive API

  This API is not applicable because log management is not supported.

- API Functional Monitoring

  As an alternative, use a third-party vendor, such as Pingdom.

- The **Tools** option in the left-hand menu is not available.

## Requirements

Anypoint Monitoring has disk and network port requirements in addition to the Anypoint Platform PCE
requirements.

For information, see [Hardware Prerequisites](https://docs.mulesoft.com/private-cloud/3.2/prereq-hardware).

## Backup and Restore

Anypoint Monitoring backup and restore are outside the normal gravity backup and restore mechanism,
and require the additional procedures. For information, see
[Configure Backup and Restore for Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/3.2/backup-and-disaster-recovery).

## Uninstall Anypoint Monitoring

If you want to uninstall the Anypoint Monitoring add-on, contact MuleSoft services.

## See Also

- [Hardware Prerequisites](https://docs.mulesoft.com/private-cloud/3.2/prereq-hardware)

- [Configure Backup and Restore for Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/3.2/backup-and-disaster-recovery)

- [Anypoint Monitoring Overview](https://docs.mulesoft.com/monitoring/)
