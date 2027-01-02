---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f95ebe85a2e34956710049d98807d02c2bcaf8e94322d2ea7fbe2d5398c97979
title: Omni Analytics External Tracking Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-omni-analytics-tracking-external-def.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omni-analytics-tracking-external-def.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bafa7311dd0028ddf1a626efd620c43872614089d5380de544d5e0bb78300e2f
products:
  - Industry Solutions
---

# Omni Analytics External Tracking Definition

An external tracking configuration that sends Omni Analytics data to an external service.

## JSON Example



```nolang
{
  "description": "Sends Omni Analytics events to Google Analytics.",
  "identifier": "0jQxx0000000001AAA",
  "isActive": "true",
  "name": "GoogleAnalytics",
  "omniExtTrackingDefKey": "b7e4c1d2-91aa-4f30-8c55-2a6d0e9f1180",
  "trackingFrameworkInformation": "{\"endpoint\":\"https://www.google-analytics.com/mp/collect\",\"parameters\":[\"measurement_id\",\"api_secret\"]}",
  "trackingServiceProvider": "Google"
}
```

## Properties

| Property Name                   | Type   | Description                                                                                                           | Filter Group and Version | Available Version |
| ------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `description`                   | String | Description of the external tracking configuration.                                                               | Small, 60.0              | 60.0              |
| `identifier`                    | String | 18-character Salesforce record ID of the external tracking configuration.                                        | Small, 60.0              | 60.0              |
| `isActive`                      | String | Indicates whether the external tracking configuration is active. Valid values are `true` and `false`. The default value is `true`. | Small, 60.0              | 60.0              |
| `name`                          | String | Unique name of the external tracking configuration.                                                               | Small, 60.0              | 60.0              |
| `omniExtTrackingDefKey`         | String | UUID that Salesforce generates to identify this record across orgs.                                              | Small, 60.0              | 60.0              |
| `trackingFrameworkInformation`  | String | JSON string that describes the external service, including the API call and input parameter names.                 | Small, 60.0              | 60.0              |
| `trackingServiceProvider`       | String | External tracking service provider that consumes Omni Analytics data. Google is an example of a provider.        | Small, 60.0              | 60.0              |
