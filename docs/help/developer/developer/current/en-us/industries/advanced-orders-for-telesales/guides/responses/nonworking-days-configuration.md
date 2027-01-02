---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a43d8aea12a86111c0715717a2c8580df11e9c62df2a2d62aee3b3a35bb4ee9
title: Nonworking Days Configuration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/nonworking-days-configuration.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/nonworking-days-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af1f417e0dfc0df185db4e09b7341a49d428815ad6c860063a42b5299794d4c5
products:
  - Industry Solutions
---
# Nonworking Days Configuration

The non-working weekday configuration per the order specification.

## JSON example

```json
{
  "nonWorkingDays": ["Saturday", "Sunday"]
}
```

## Properties

| Property Name    | Type     | Description                                                                                                                                                                                                                             | Filter Group and Version | Available Version |
| ---------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `nonWorkingDays` | String[] | The list of weekdays that aren't working days per the order specification configuration. This list is empty when every day of the week is a working day. Values are Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, and Sunday. | Small, 68.0              | 68.0              |
