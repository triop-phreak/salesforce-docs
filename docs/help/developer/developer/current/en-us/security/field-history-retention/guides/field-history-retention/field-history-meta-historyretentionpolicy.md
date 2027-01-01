---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b72520acf4345fec7ab82b4ad6fbfcadf4bba385844e6e2c910c48650944b920
title: HistoryRetentionPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/field-history-retention/guides/field-history-retention/field-history-meta-historyretentionpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/field-history-retention/guide/field-history-meta-historyretentionpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4501a16fd626a739048f2e3a26899a19ad20dc3e68e80fbec397435d9bb40851
products:
  - Security
---

# HistoryRetentionPolicy

Represents the policy for archiving field history data. When you set a policy, you specify the number of months that you want to keep field history in Salesforce before archiving it. By default, when Field Audit Trail is enabled, all field history is retained.

This component is only available to users with the RetainFieldHistory permission.

## Declarative Metadata File Suffix and Directory Location

Field history retention policies are defined as part of a standard or custom object. You can set field history retention policies for objects individually.

## Version

Available in API version 31.0 and later.

## Fields

### archiveAfterMonths

-   **Field Type**: int
-   **Description**: Required. The number of months that you want to keep field history data in Salesforce before archiving. You can set a minimum of 1 month and a maximum of 18 months. If you don't set a number, the default is 18 months. (That is, Salesforce maintains data for 18 months before archiving.)

### archiveRetentionYears

-   **Field Type**: int
-   **Description**: The number of years until you manually delete data from the archive. Use this field as a reminder for manually deleting data. By default, field history data isn’t automatically deleted when Field Audit Trail is enabled.

### description

-   **Field Type**: string
-   **Description**: A text description for the history retention.

### gracePeriodDays

-   **Field Type**: int
-   **Description**: The number of days of extra time after the `archiveAfterMonths` period before the data is archived. The `gracePeriodDays` interval applies only to the first time that the data is archived; because all the data is copied the first time, the operation can take longer than subsequent times when only the data that changed since the last archival operation is copied. The `gracePeriodDays` provides extra time for the administrator to prepare the organization before the initial archive operation. You can set a minimum of zero days and a maximum of 10 days. If no number is set, the default is 1 day.

## Declarative Metadata Sample Definition

This sample shows the definition of a history retention policy for a custom object.

```xml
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

