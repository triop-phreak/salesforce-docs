---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56797ac28e5c9e0884a796f443c1b25c7a5e65c47569503f98098e9488061ee1
title: Update a Schema
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_services_update_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_services_update_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 047f7c0424a4874a2364b911bc7c8e3a3c70eb4d455bb0857575d129bb1dfadf
description: For an existing External Services registration, you can update the current schema with a new version.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Update a Schema

For an existing External Services registration, you can update the current schema with a new version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To update the schema of an existing registration.

1. From Setup in Lightning Experience, enter External Services in the Quick Find box, and select **External Services**.
2. Click the arrow in the service’s Actions column, and select Edit.
3. On the Select an API Source page, select whether you’re importing an API spec From Mulesoft Anypoint Platform, or From API Specification.
4. Update the named credential, if necessary.
5. If your schema includes operations that aren’t supported, you can filter them out by toggling on Only include supported operations (default). To learn why operations can't be included and to show errors, toggle it off. Toggling it off and showing errors is useful when you’re troubleshooting your API spec. For example, it can help identify wrong data types, undefined object references, and wrong or invalid OpenAPI attributes. If you aren’t sure, leave it toggled on.
6. Enter a schema URL path (or endpoint) that points to the updated schema, or provide the complete, updated schema. If you enter a schema URL path, it must begin with “/” and be a relative path. For example, /accountSchema.json. If you provide a schema, it must be complete, valid OpenAPI 2.0 or 3.0, and JSON or YAML compliant.
7. Click **Save and Next**. If your schema includes non-supported media types, the system displays the Associate operations with supported media types page. Select a valid mapping for each non-supported type, as described in Mapping Media Types during Registration.
8. Select the operations you want to import into your external service registration, or deselect the ones you want to delete.
9. Click **Next**.
10. Click **Done**.