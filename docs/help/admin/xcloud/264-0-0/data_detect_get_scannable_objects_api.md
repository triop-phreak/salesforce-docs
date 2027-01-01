---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a1130594770e7a5f0ea205b169fbcbc5f69735ffa0c3f189d63734dd6ba04be
title: Get a List of Scannable Objects in a Scan Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_get_scannable_objects_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_scannable_objects_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1248b943ff708d50afb45a1167db6613e08936bda9ac9d3377aa00e66b43d63d
description: Returns a list of all scannable objects that can be added to a scan policy.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get a List of Scannable Objects in a Scan Policy

Returns a list of all scannable objects that can be added to a scan policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

Objects that you don't have access to aren't returned. Results are returned in pages, and the server sets the page size. To get the next page, pass the `nextPageToken` value from the response as the `pageToken` query parameter. When `nextPageToken` isn't returned, you've reached the last page.

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/{policyId}/objects/scannable -H "Authorization: Bearer token"  -X GET
```

## Query Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">pageToken</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">optional</td><td class="slds-cell-wrap" style="vertical-align:top;">A paging cursor. To get the next page, pass back the <code>nextPageToken</code> from the previous response exactly as you received it. Defaults to the first page</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

None required

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
  "objects": [
    { "apiName": "Contact", "label": "Contact", "fieldCount": 12 },
    { "apiName": "Lead", "label": "Lead", "fieldCount": 8 }
  ],
  "nextPageToken": "NTA"
}

```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 400 RESPONSE BODY

```
{
	"errorCode": "INVALID_API_INPUT", "message": "The page token is invalid or does not belong to this request."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 403 RESPONSE BODY

```
{
	"errorCode": "INSUFFICIENT_ACCESS", "message": "You do not have access to DataDetect."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 404 RESPONSE BODY

```
{
	"errorCode": "RESOURCE_NOT_FOUND", "message": "No policy exists for the supplied id."
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 500 RESPONSE BODY

```
{
	"errorCode": "UNKNOWN_EXCEPTION", "message": "An unexpected error occurred while listing scannable objects."
}
```