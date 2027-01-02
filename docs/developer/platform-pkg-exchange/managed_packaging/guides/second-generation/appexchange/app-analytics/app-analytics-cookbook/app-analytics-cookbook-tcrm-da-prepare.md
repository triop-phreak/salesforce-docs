---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51be276e5bdf6d73e243be6c8033d553751be60dd251a48fdc34f49979ee308d
title: Create Your App Analytics Dataset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/appexchange/app-analytics/app-analytics-cookbook/app-analytics-cookbook-tcrm-da-prepare.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-cookbook-tcrm-da-prepare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4738033a43082cd1c6830388979e9628eee3a3ffa2dee6dbd652eaa81adc7c78
products:
  - AppExchange
---

# Create Your App Analytics Dataset

Create a RawPackageLogFile App Analytics dataset using your `RawPackageLogFile.csv` file.

## Before You Begin

| Required Editions                                                                        |
| ---------------------------------------------------------------------------------------- |
| Available in: both Salesforce Classic and Lightning Experience                           |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

In your org in Analytics Studio in CRM Analytics:

1.  Click **Create** and select **Dataset**.
2.  Click **CSV File** and select your `RawPackageLogFile.csv` file.
3.  Click **Next**.
4.  Name your dataset `RawPackageLogFile` and select your **PartnerIntelligence** app.
5.  Click **Next**.
6.  For **event_count**, **num_fields**, **num_soql_queries**, **operation_count**, and **rows_processed** fields, change the field type from **Dimension** to **Measure** and add these specifications.

    - Default value: `0`
    - Scale: `0`
    - Precision: `18`

7.  Search for **timestamp_derived** and make sure that its field type is **Date**.
8.  Click **Upload File**.
