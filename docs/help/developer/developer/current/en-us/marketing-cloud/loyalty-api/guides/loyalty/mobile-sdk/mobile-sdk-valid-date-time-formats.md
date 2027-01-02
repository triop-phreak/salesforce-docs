---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26a64c80c8f01ea9e436e6ab87f7a4bbbdb08d8102b151b8ec637fe712d09e1d
title: Supported DateTime Format
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-valid-date-time-formats.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-valid-date-time-formats.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd8aae67579b89ef5ade51179ecff26c21a7a7809df4b22647b2cafc40676ba8
products:
  - Loyalty Management
---

# Supported DateTime Format

Use the `yyyy-MM-dd’T’HH:mm:ss.SSSZ` format to specify dateTime fields. Currently, the Loyalty Management Mobile SDK doesn’t support defining custom datetime formats.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

-   yyyy is the four-digit year
-   MM is the two-digit month (01-12)
-   dd is the two-digit day (01-31)
-   T is a separator indicating that time-of-day follows
-   HH is the two-digit hour (00-23)
-   mm is the two-digit minute (00-59)
-   ss is the two-digit seconds (00-59)
-   SSS is the optional three-digit milliseconds (000-999)
-   Z is the reference UTC timezone

