---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfbf7e0072aed46a0c801f63e1185be4c42fe5e17afe5fb189c06be2262014c6
title: Protect Active Connector Settings in Data 360 Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_protect_active_connector_settings_during_devops_datakit_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_protect_active_connector_settings_during_devops_datakit_deployment.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 453ba74c1e47f884b68063a83b14826840256dafae506af425c3d0b7c485a273
description: Ensure configuration stability and reduce the manual work required to re-authorize connections in Data 360 sandboxes. If a connector is active in the target org, DevOps data kit deployments now ignore changes to connector attributes to avoid overwriting your settings. This protection applies to all data stream connectors.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Protect Active Connector Settings in Data 360 Sandbox

Ensure configuration stability and reduce the manual work required to re-authorize connections in Data 360 sandboxes. If a connector is active in the target org, DevOps data kit deployments now ignore changes to connector attributes to avoid overwriting your settings. This protection applies to all data stream connectors.

**Where:** This change applies to Data 360 Developer, Enterprise, Performance, and Unlimited editions. It is not available in Government Cloud.

**When:** This functionality is available starting in March 2026.

**How:** To begin data ingestion for connectors, activate the connection in the target org. View connector details on the Data Stream Bundle page.

#### See Also

- [_Salesforce Help_: Considerations for Sandbox in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_consideration.htm&language=en_US)