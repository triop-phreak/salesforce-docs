---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5de4ba718a51923d2963b38b18aa334c94c53a6fc62b65fe8a340c8f25108964
title: Identify How a User Interacted with Your Packaged Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/appexchange/app-analytics/app-analytics-read-logs/app-analytics-read-logs-how-user-interacts.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-read-logs-how-user-interacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 921866b1c3e13b097e0a7f1b869674fd4276f31ee8ddd35c566aba58b9c0ad07
products:
  - AppExchange
---

# Identify How a User Interacted with Your Packaged Component

After you identify your packaged component and who interacted with it, identify how the user interacted with your packaged component.

## Before You Begin

| Required Editions                                                                        |
| ---------------------------------------------------------------------------------------- |
| Available in: both Salesforce Classic and Lightning Experience                           |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

- Identify how the user interacted with your packaged component with `log_record_type`.

  Other common fields associated with each interaction are:

  - `request_id`
  - `timestamp_derived`
