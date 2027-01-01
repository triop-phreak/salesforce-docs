---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7f73df07e0a87414543e06acd7ed59b2ba697dc082778a6df45e77fd016b110
title: Simplify Incident Ownership with Streamlined Assignment Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_service_simplified_incident_ownership.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_service_simplified_incident_ownership.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 891eceeadf819dc27622d1e9dd66838b6861d1b2aa44a33b8ce5487b54137d12
description: Reduce confusion and simplify incident assignment by using a clear ownership model. Use the Incident Owner field for individual ownership and the Assigned Group field for group ownership. Additionally, the Assigned Group field now accepts only public groups, not queues, maintaining a clear distinction between queue-based routing via Incident Owner and team-based work assignments via Assigned Group.
products:
  - Cross Cloud
release: "264"
---
# Simplify Incident Ownership with Streamlined Assignment Fields

Reduce confusion and simplify incident assignment by using a clear ownership model. Use the Incident Owner field for individual ownership and the Assigned Group field for group ownership. Additionally, the Assigned Group field now accepts only public groups, not queues, maintaining a clear distinction between queue-based routing via Incident Owner and team-based work assignments via Assigned Group.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Agentforce IT Service Management.

**How:** For new orgs created after Winter '26, the legacy Assigned User field is hidden by default and it's also inaccessible via API. Update any integrations to use Incident Owner instead. For existing orgs, you can use the Assigned User field, but we recommend that you transition to the streamlined model for future implementations. For all workflows, use Incident Owner to assign incidents to individual users or queues, and use Assigned Group to assign incidents to teams.