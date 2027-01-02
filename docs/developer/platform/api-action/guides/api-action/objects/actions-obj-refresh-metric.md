---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 633493d02f5cbebc1589b939ee1cface99ed65769fbdb58c106b5af1c26a970c
title: Refresh Metric Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-refresh-metric.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-refresh-metric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41a6754c713b780f2de7b79a4dd0469265b0e1c6c738de894f3a1eb3115306d9
products:
  - Salesforce Platform
---

# Refresh Metric Actions

Update a metric's Current Value field if it's linked to a summary field in a Salesforce report. The refresh runs as the metric owner.

This object is available in API version 34.0 and later.

## Supported REST HTTP Methods

**URI:** Get a list of metric refresh actions: `/services/data/vXX.X/actions/standard/metricRefresh`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`metricId`|string|Required. The metric linked to a Salesforce report.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`resultingMessage`|string|The message that indicates the results of the metric refresh.|

