---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d023fcda8cbbdc06787c0427a18ea11c902b465790ba732529b4e52d85f184a6
title: Null Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_services_schema_def_null_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_services_schema_def_null_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6f621633892877b8b31241c11a30f5977292894e0b47f9b38fc4be3ba66e367
description: Learn null values are interpreted by External Services.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Null Values

Learn null values are interpreted by External Services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

OpenAPI 2.0 doesn’t support the JSON or YAML schema type `null`. See [JSON Schema - 4.2.1 Instance Data Model](https://json-schema.org/draft/2020-12/json-schema-core.html#rfc.section.4.2.1).

OpenAPI 3.0 has added support to allow values to be nullable. See [OpenAPI 3 - Schema Object](https://swagger.io/specification/#schema-object).

External services allow null values in the request payload or the response payload for both OpenAPI 2.0 and 3.0 specifications regardless of whether the specification forbids or explicitly allows its use.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip If null values aren’t allowed for your service integration, validate the request payload for null values before invoking an external service.