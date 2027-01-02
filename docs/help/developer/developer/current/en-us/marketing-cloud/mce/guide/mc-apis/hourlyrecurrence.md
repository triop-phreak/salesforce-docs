---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aab68e843d5cc405bde74ac1872ca572a52771d4c586cd3244d0e25606273601
title: HourlyRecurrence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/hourlyrecurrence.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/hourlyrecurrence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10f44281855e18c926fb80f5c7f54752ff96d07baeed24ec9b50f3ea5aa1d5d8
products:
  - Marketing Cloud Engagement
---
# HourlyRecurrence

An object that specifies an hourly recurrence pattern and value. This recurrence can be used with campaigns.

## Properties

| Name                          | Data Type                                                             | Description                                                                                        |
| ----------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `HourInterval`                | Int                                                                   | Specifies hour interval in hourly recurrence pattern.                                              |
| `HourlyRecurrencePatternType` | [HourlyRecurrencePatternTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/hourlyrecurrencepatterntypeenum.md) | Defines the pattern type for an hourly recurrence. Valid values include:<ul><li>Interval</li></ul> |

## Related Items

- [Perform a Campaign](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/performing_a_campaign_via_the_web_service_api.md)
