---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 652f064933887009cd0c0547aa950ce753354d23a6eaa572cc2b09316f1b29dc
title: Donor Options Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-donor-options-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-donor-options-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7e5b341c915cf3d2758f87a1f3a0d189c4dbea5c459ef40bef404c6ee42d6c4
products:
  - Nonprofit
---

# Donor Options Details Input

Input representation of the available donor processing options that includes targeted update logic for the donor-related components of the commitment transaction.

## JSON Example



```nolang
"donorOptions": {
      "defaultUpdateLogic": "update_all"
    }
```

## Properties

| Name                  | Type   | Description                                 | Required or Optional | Available Version |
| --------------------- | ------ | ------------------------------------------- | -------------------- | ----------------- |
| `default​UpdateLogic` | String | Default update value for the donor updates. | Optional             | 60.0              |

Valid values for `defaultUpdateLogic`:

- `update_all`—If an existing donor is matched (whether by a record ID, external ID, or Duplicate Rules), any donor properties that are provided are updated on the matched donor's account, including any custom account field mappings.
- `no_update`—If an existing donor is matched (whether by a record ID, external ID, or Duplicate Rules), none of the donor properties that are provided are updated on the matched donor's account, including any custom account field mappings.
