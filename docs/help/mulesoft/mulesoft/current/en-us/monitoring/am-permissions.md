---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6ab6f1e13c382222c82b9f5b6c5864492ba4498c418a715f5a411a08233e2742
title: Managing Permissions for Anypoint Monitoring
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/monitoring/am-permissions.md
canonical_url: https://docs.mulesoft.com/monitoring/am-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 10157076a9ed75e3bfe025ee6eefa4b0ecb5d3056d358ad1b2fa1532900e5c7b
description: Manage user permissions to control access to MuleSoft Anypoint Monitoring features such as dashboards, alerts, and logs.
products:
  - Monitoring
latest: true
---
---
product: Monitoring
description: Manage user permissions to control access to MuleSoft Anypoint Monitoring features such as dashboards, alerts, and logs.
keywords: MuleSoft, Anypoint Monitoring, permissions, access control, monitoring roles, Anypoint Access Management, user permissions
---

# Managing Permissions for Anypoint Monitoring

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Manage access to Anypoint Monitoring features — including dashboards, alerts, and logs — using these
product-specific permissions:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Required Permissions</th><th>Grants the Ability to</th><th>Notes</th></tr></thead><tbody><tr><td><div><div><p>Monitoring Administrator</p></div></div></td><td><div><div><p>View, create, modify, and delete content in Anypoint Monitoring.</p></div></div></td><td><div><div><p>&nbsp;</p></div></div></td></tr><tr><td><div><div><p>Monitoring Viewer</p></div></div></td><td><div><div><p>View but not modify content in Anypoint Monitoring.</p></div></div></td><td><div><div><p>&nbsp;</p></div></div></td></tr><tr><td><div><div><p>Telemetry Exporter Administrator</p></div></div></td><td><div><div><ul><li><p>View connections and configurations in Telemetry Exporter.</p></li><li><p>Create, modify, and delete connections in Telemetry Exporter.</p></li><li><p>Create, modify, and delete configurations in Telemetry Exporter.</p></li></ul></div></div></td><td><div><div><p>Assign this permission at the root organization level.</p></div><div><p>Availability of this permission depends on your organization’s subscription tier.</p></div></div></td></tr><tr><td><div><div><p>Telemetry Exporter Configurations Manager</p></div></div></td><td><div><div><ul><li><p>View connections and configurations in Telemetry Exporter.</p></li><li><p>Create, modify, and delete configurations in Telemetry Exporter.</p></li></ul></div></div></td><td><div><div><p>Availability of this permission depends on your organization’s subscription tier.</p></div></div></td></tr></tbody></table>

In addition to Monitoring Administrator and Anypoint Monitoring Viewer permissions, asset-specific
permissions are required to view and read API and app data for some deployments. For example, if you
have the Anypoint Monitoring Viewer permission and want to view Anypoint Monitoring data on a hybrid
Mule app deployment, you must also have the Read Applications permission (from Runtime Manager) in
the same environment that the app is deployed to.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Deployment Type</th><th>Permission</th><th>Grants the Ability to</th><th>Permission Type</th></tr></thead><tbody><tr><td><div><div><p>Hybrid Deployment Data</p></div></div></td><td><div><div><p>Read Applications</p></div></div></td><td><div><div><p>View app data for hybrid deployments. See also, <a href="https://docs.mulesoft.com/monitoring/am-installing">Setting Up Monitoring for Hybrid Deployments</a>.</p></div></div></td><td><div><div><p><a href="https://docs.mulesoft.com/access-management/permissions-by-product#runtime-manager">Runtime Manager</a></p></div></div></td></tr><tr><td rowspan="2"><div><div><p>Omni Gateway (formerly Flex Gateway) Deployment Data</p></div></div></td><td><div><div><p>View API Alerts</p></div></div></td><td><div><div><p>View the API alerts for Flex API data.</p></div></div></td><td><div><div><p><a href="https://docs.mulesoft.com/access-management/permissions-by-product#api-manager">API Manager</a></p></div></div></td></tr><tr><td><div><div><p>Read Servers</p></div></div></td><td><div><div><p>View server and Omni Gateway (formerly Flex Gateway) resources.</p></div></div></td><td><div><div><p><a href="https://docs.mulesoft.com/access-management/permissions-by-product#runtime-manager">Runtime Manager</a></p></div></div></td></tr></tbody></table>

## See Also

- [Access Management Teams](https://docs.mulesoft.com/access-management/teams)

- [Access Management Roles](https://docs.mulesoft.com/access-management/roles)

- [Access Management Managing Permissions](https://docs.mulesoft.com/access-management/managing-permissions)

- [Access Management External Organization Access](https://docs.mulesoft.com/access-management/external-organization-access)

- [Permissions in API Manager](https://docs.mulesoft.com/api-manager/latest/environment-permission-task)

- [Permissions in CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ps-assign-permissions)
