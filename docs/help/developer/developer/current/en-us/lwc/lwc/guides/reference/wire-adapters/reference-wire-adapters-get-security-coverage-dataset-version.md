---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d106f13ace2c1b4b7e00bf2d445c81ac3741bd7033c5d4f5a705f2a2654d28c
title: getSecurityCoverageDatasetVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-security-coverage-dataset-version.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-security-coverage-dataset-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be571c217adff25dd3cfe71e45ea1df007a38a75d6324694a2594ca9d961c130
products:
  - Salesforce Platform
---
# `getSecurityCoverageDatasetVersion`

Returns the security coverage, also known as sharing inheritance, for a particular dataset version. The source objects listed are local to the org. Objects from other orgs or other external sources aren’t returned.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getSecurityCoverageDatasetVersion } from "lightning/analyticsWaveApi";

export default class GetSecurityCoverageDatasetVersion extends LightningElement {
  @api dIDorAPI; // or fetch the id or developer name for the dataset object
  @api vId; // or fetch the version id
  @wire(getSecurityCoverageDatasetVersion, {
    datasetIdOrApiName: "$dIDorAPI",
    versionId: "$vId",
  })
  onGetSecurityCoverageDatasetVersion({ data, error }) {
    if (error) {
      console.log("getSecurityCoverageDatasetVersion(${dIDorAPI}) ERROR:", error);
    } else if (data) {
      console.log("getSecurityCoverageDatasetVersion(${dIDorAPI}) RESPONSE:", data);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/security/coverage/objects/${objectApiName}/users/${userId}
```

`getSecurityCoverageDatasetVersion` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_security_coverage_dataset_version.htm).

## Parameters

| Parameter Name       | Type   | Description                         | Required?                                  |
| -------------------- | ------ | ----------------------------------- | ------------------------------------------ |
| `datasetIdOrApiName` | String | The API name of the dataset object. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `versionId`          | String | The ID of the dataset version.      | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Dataset Coverage](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataset_coverage.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
