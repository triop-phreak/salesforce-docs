---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e42f172360ba65eb2883d2850f481ac6e3f386863a21f90bc4cd7423f396c9e
title: Configuration Item Impact Associations Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/references/overview.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/references/connect-overview/overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c76334963eef91c36254d315c9bd0c16e61dfde0e9d395bf98106bb066b22b3a
products:
  - Agentforce IT Service
---
# Configuration Item Impact Associations Overview

A configuration item (CI) impact association links a CI to an incident, problem, or change request. For example, if an outage affects a server, you can link the server’s CI to the incident and set the impact type to `Affected`.

Use the `/connect/cmdb/ciImpactAssociations` resource in the Agentforce IT Service Connect REST API to manage these links.

- **List associations (GET).** Specify the record type (`Incident`, `Problem`, or `ChangeRequest`) in `entityType` and the record ID in `entityId`. The response lists the associated CIs and their relationship types.
- **Create an association (POST).** Include `entityType`, `entityId`, `ciId`, and `impactType` in the request body. Set `impactType` to `Affected` or `Impacted`. Save the association ID returned in the response.
- **Remove an association (DELETE).** Pass the association ID as `linkId`. This removes the link and leaves the CI and the related record in place.
