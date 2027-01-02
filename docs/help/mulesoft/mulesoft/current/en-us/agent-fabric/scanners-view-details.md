---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 168d6741c3153d72f562d694ba8387125a308ae0e06eeb469c7dd97f5bb6d598
title: View Scanner History and Settings
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/scanners-view-details.md
canonical_url: https://docs.mulesoft.com/agent-fabric/scanners-view-details
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 70ae1e17c54e94b57552db92e37ae4cf3c64200ce782c2e26bd9e0ea68d52fd3
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
keywords: scanner detail tabs, scanner overview tab, scanner services tab, scanner settings tab, provider scanners
---

# View Scanner History and Settings

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

View details about a scanner and its scan history by selecting a configured scanner from the
provider list. Scanner details show information about the provider, when it was created, last
completed scan, and scan history. After you select a configured scanner, use the **Overview**,
**Services**, and **Settings** tabs to review scanner state and configuration. Tab content varies by
scanner type and provider capabilities.

## Open Scanner Detail Tabs

1.  From **Platform** > **Providers**, open a connected provider.

2.  Select a configured scanner from the scanner list.

3.  Use the tabs to review scanner results and configuration.

## Overview Tab

Use **Overview** to check scanner summary information, such as:

- Services and instances counts.

- Scan history and run status.

- Last scan time and scanner health indicators.

- Activity Log with a real-time timeline of scan progress events.

For Akamai API Security scanners, the overview represents correlation and security enrichment
activity for existing services. Akamai scanners don’t import new services.

When a scan starts, the **Activity Log** appears between **Scan Details** and **Scan Results**. It’s
a real-time timeline of the events a scanner run emits, such as connecting to the provider,
resolving credentials, processing pages, and completing the scan. Each entry shows a timestamp, a
log level (`INFO` or `DEBUG`), and a message. The log also reports the total event count.

- Log detail:

  By default, the log includes `DEBUG` entries. Select **Hide Debug** to show only `INFO` events;
  select it again to show `DEBUG` events.

- Audit trail:

  When you view scan history, the Activity Log shows which assets were added and which already
  existed (for example, `5 discovered, 5 added`).

## Services Tab

Use **Services** to review services linked to the scanner and open service details for
investigation. The tab reflects scanner-managed output for those services.

For import scanners, this tab reflects discovered services imported by scan runs. For Akamai API
Security scanners, it reflects existing services associated with correlated security data.

## Settings Tab

Use **Settings** to review and update scanner configuration values, such as provider connection
details, run schedule, and scanner metadata. You can also delete the scanner from this tab.

For API gateway providers that support policy write, the scanner uses a single connection, and what
you can do depends on the permissions granted to that connection’s identity on the provider. Read
access enables discovery and policy read; the provider’s write scope additionally enables policy
write (apply, enable, disable, and remove). Use **Settings** to review and update the connection
credentials—for example, after you grant the connection the provider’s write scope. For
provider-specific read and write scopes, see
[Policy Write Prerequisites](https://docs.mulesoft.com/agent-fabric/scanners-prerequisites-reference#_policy_write_prerequisites).

## Tab Content by Scanner Type

Import scanner

Shows imported discovery activity in scanner tabs, including newly discovered services.

Akamai API Security scanner

Shows correlation and governance enrichment activity for existing services, including risk and
findings signals.

API gateway scanner

For providers that support policy write (Azure API Management, Google Apigee, and Kong Gateway), the
**Settings** tab is where you review and update the connection credentials used for policy write on
discovered APIs.

## See Also

- [View and Manage Provider Connections](https://docs.mulesoft.com/agent-fabric/providers-manage)

- [Enable Automated Service Discovery](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers)

- [Correlate Risk Using Akamai API Security](https://docs.mulesoft.com/agent-fabric/akamai-risk-correlation)

- [Run and Manage Scanners](https://docs.mulesoft.com/agent-fabric/scanners-manage)
