---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d5bbf87c00a1f686c3484c5173b69d47935045103b598411960d0826ad9ac1e
title: Salesforce My Trust Center API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mytrust_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mytrust_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a60e9f0074d8133c011bf52065e140cf4a5d952371b3292634318c9549ac04f
description: Use the Salesforce My Trust Center API to bring events for your tenants into your monitoring, alerting, and IT service management tools. The My Trust Center API replaces the Trust Status API, so move your existing Trust Status API integrations to the My Trust Center API.
products:
  - Cross Cloud
release: "264"
---
# Salesforce My Trust Center API

Use the Salesforce My Trust Center API to bring events for your tenants into your monitoring, alerting, and IT service management tools. The My Trust Center API replaces the Trust Status API, so move your existing Trust Status API integrations to the My Trust Center API.

## Tenant and Event Data in the My Trust Center API

The My Trust Center API returns the same tenant and event data that you see in My Trust Center, for all the tenants associated with your Trailblazer account. Use the API to:

- List the tenants that you can access.
- Get a snapshot of the ongoing and upcoming events across your tenants.
- Search events by tenant, event type, and time window.
- Get an event's full timeline of status updates.
- Get a tenant's event history.

For setup steps, code examples, and the full API reference, see the [My Trust Center API developer documentation](https://developer.salesforce.com/docs/mytrust-api/overview.html).

## Personal Access Tokens for the My Trust Center API

The My Trust Center API authenticates every request with a personal access token (PAT). To create a PAT, log in to [My Trust Center](https://my.trust.salesforce.com/settings), click the **Settings** tab, and then in the Personal Access Tokens section, click **Create Token**.

- A PAT can access the same tenants that you can access in My Trust Center.
- Only one PAT can be active at a time. To create another PAT, first revoke your current one.
- A PAT that you create in My Trust Center expires after 7, 15, or 30 days. Your integration can refresh the PAT through the API for up to 365 days in total. See [Authenticate with a Personal Access Token](https://developer.salesforce.com/docs/mytrust-api/authentication.html) in the developer documentation.
- My Trust Center shows the PAT only once. Store it in a secure location, such as a secrets manager.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trust_status-264-0-0-production-enus/66911938-6f26-4af0-8fe4-cfc763cf06c2/images/icon_important.png)

Important Treat your PAT like a password. Anyone who has your PAT can see the events for every tenant that you can access.

## Service Accounts for the My Trust Center API

To connect your monitoring tool by using a service account instead of your own account, use a service account user with the Unified Employee license. A service account user with that license can log in to My Trust Center and create a PAT. The service account user's PAT can access each tenant where the service account user exists, so create the user in every tenant that you want to monitor.

To set up the Unified Employee license and the custom profile for the service account user, see [Give Users Visibility into Salesforce My Trust Center Without a Full License](https://help.salesforce.com/s/articleView?id=xcloud.mytrust_visibility_unified_employee.htm&release=264.0.0&type=5 "To give users view-only access to a tenant in Salesforce My Trust Center without a full license, assign them the Unified Employee license. Users with this license can view Salesforce My Trust Center for the tenant but can't access Salesforce itself.").