---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ba30533c77f4301e722f5768f45a7e658f48f7ac230ed5c0fd66802bc2a7ff0
title: Connection Management in Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_connection_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_connection_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbbbb834298c12696ae14143f84d260b5f6cb41667ac42e89846f98f78e7f83c
description: Monitor and manage your Marketing Intelligence data source connections from a single, centralized location.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Connection Management in Marketing Intelligence

Monitor and manage your Marketing Intelligence data source connections from a single, centralized location.

Access Connection Management from the Data Management tab to monitor all your data source connections in one place. View connection health, supported pipelines, token expiry dates, and sync timestamps so you can identify stale or at-risk connections before they disrupt reporting pipelines.

## Connection Statuses

Connection Management uses statuses to help you evaluate connection state and urgency.

- Active — The connection is available and ready for scheduled processing
- Processing — The connection is currently running or being processed
- Expired — Authentication is no longer valid and user action is needed
- Error — The connection encountered a problem and requires investigation

## What You Can Do with Connection Management

- View all data source connections in one place
- Monitor connection health with status indicators
- View token expiry dates before credentials expire
- Check sync timestamps to understand data freshness
- See which pipelines each connection supports
- Identify and resolve connection issues before they disrupt reporting pipelines
- Create, edit, re-authenticate, or remove data source connections