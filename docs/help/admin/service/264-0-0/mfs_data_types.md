---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: deeff607e76b95b78410ea9c99fd9bacd684424911a414c3c7e6c0668e7077fc
title: Supported Data Types in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4331a985081414f1bd9882ca50e43f99844dccf5f50e1ea90248919ccdaeedad
description: Learn which data types are supported in the Field Service mobile app for Android and iOS.
products:
  - Field Service
release: "264"
---
# Supported Data Types in the Field Service Mobile App

Learn which data types are supported in the Field Service mobile app for Android and iOS.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

 
| Data Type | Supported? |
| --- | --- |
| Auto Number | Supported |
| Formula | Supported |
| Roll-Up Summary | Not supported |
| Lookup Relationships | Not supported |
| External Lookup Relationship | Not supported |
| Checkbox | Supported (Shows Yes/No) |
| Currency | Supported |
| Date | Supported |
| Date/Time | Supported. These fields aren't supported: Scheduled End, Scheduled Start, Arrival Window End, Arrival Window Start. |
| Email | Supported |
| Geolocation | Supported |
| Number | Supported |
| Percent | Supported |
| Phone | Supported |
| Picklist | Supported. Picklists with fewer than six options are shown in an expanded view. |
| Picklist (Multiple Select) | Supported. Picklists with fewer than six options are shown in an expanded view. |
| Text | Supported |
| Text Area | Supported |
| Text Area (Long) | Supported |
| Text Area (Rich) | Supported |
| Text Area (Encrypted) | Supported |
| Time | Not supported. Time fields without a date aren't supported. |
| URL | Supported |

#### See Also

- [Field Service Mobile App Limitations](https://help.salesforce.com/s/articleView?id=service.mfs_limits.htm&release=264.0.0&type=5 "Review limitations and considerations for the Field Service mobile app for Android and iOS.")
- [Customize the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_customize.htm&release=264.0.0&type=5 "Learn how to customize the Field Service mobile app’s screens, actions, and branding settings, and create unique mobile experiences for different user profiles.")