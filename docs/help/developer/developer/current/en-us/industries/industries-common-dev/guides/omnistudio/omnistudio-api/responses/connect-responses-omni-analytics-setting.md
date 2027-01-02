---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 781b9a6c7f95705832c0ad6498a975ca4865ab98b4307fc18f05d674fe571070
title: Omni Analytics Setting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-omni-analytics-setting.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omni-analytics-setting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9641b5ffb1dc4390a3cc2a54ee6e5dcdc0c1bc870bf22776ff5a97a79f2f5e1e
products:
  - Industry Solutions
---

# Omni Analytics Setting

An org-wide Omni Analytics setting and its value.

## JSON Example



```nolang
{
  "name": "EnableInternalTracking",
  "value": "true"
}
```

## Properties

| Property Name | Type   | Description                                | Filter Group and Version | Available Version |
| ------------- | ------ | ------------------------------------------ | ------------------------ | ----------------- |
| `name`        | String | Name of the Omni Analytics setting.    | Small, 60.0              | 60.0              |
| `value`       | String | Value of the setting.                  | Small, 60.0              | 60.0              |
