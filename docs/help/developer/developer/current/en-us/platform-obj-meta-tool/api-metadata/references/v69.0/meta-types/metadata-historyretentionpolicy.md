---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4637d26d8122a930dd00d2ac55a7fc2181eb118ccde4af92ad8ef56809d0ff2
title: HistoryRetentionPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-historyretentionpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-historyretentionpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e5a5bb81044be20a239c13267739d21921be1305b2b0b0aa84deef19c68ced5
products:
  - Salesforce Platform
---

# HistoryRetentionPolicy

Represents the policy for archiving field history data. When you set a policy, you specify the number of months that you want to keep field history in Salesforce before archiving it. By default, when Field Audit Trail is enabled, all field history is retained.

This component is only available to users with the RetainFieldHistory permission.

## File Suffix and Directory Location

Field history retention policies are defined as part of a standard or custom object. You can set field history retention policies for objects individually. See [CustomObject](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md) for more information.

## Version

Introduced in API version 31.0.

## Fields

### archiveAfterMonths

- **Type:** int
- **Required:** Yes
- **Description:** Required. The number of months that you want to keep field history data in Salesforce before archiving. You can set a minimum of 1 month and a maximum of 18 months. If you don't set a number, the default is 18 months. (That is, Salesforce maintains data for 18 months before archiving.)

### archiveRetentionYears

- **Type:** int
- **Required:** Yes
- **Description:** The number of years until you manually delete data from the archive. Use this field as a reminder for manually deleting data. By default, field history data isn’t automatically deleted when Field Audit Trail is enabled.

### description

- **Type:** string
- **Required:** No
- **Description:** A text description for the history retention.

### gracePeriodDays

- **Type:** int
- **Required:** No
- **Description:** The number of days of extra time after the `archiveAfterMonths` period before the data is archived. The `gracePeriodDays` interval applies only to the first time that the data is archived; because all the data is copied the first time, the operation can take longer than subsequent times when only the data that changed since the last archival operation is copied. The `gracePeriodDays` provides extra time for the administrator to prepare the organization before the initial archive operation. You can set a minimum of zero days and a maximum of 10 days. If no number is set, the default is 1 day.

## Declarative Metadata Sample Definition

This sample shows the definition of a history retention policy for a custom object.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
   <historyRetentionPolicy>
       <archiveAfterMonths>6</archiveAfterMonths>
       <archiveRetentionYears>5</archiveRetentionYears>
       <description>My field history retention</description>
   </historyRetentionPolicy>

...
</CustomObject>
```

