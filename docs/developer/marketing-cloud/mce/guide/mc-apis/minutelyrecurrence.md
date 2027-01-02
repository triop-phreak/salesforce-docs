---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39644993edea710eccbd43246cd3b7c3c78a273a4eeb9b4ec087c627a1d5bbdf
title: MinutelyRecurrence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/minutelyrecurrence.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/minutelyrecurrence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f98d7ec81c4d286e128082588aa5d8d179bf159ea6445895e7e0319f5a7314a2
products:
  - Marketing Cloud Engagement
---
# MinutelyRecurrence

An object that specifies recurrence pattern in which an action repeats after a specific number of minutes. This recurrence can be used with campaigns.

## Properties

| Name                            | Data Type                                                                 | Description                                                                                       |
| ------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `MinuteInterval`                | Int                                                                       | Indicates a recurrence interval of minutes.                                                       |
| `MinutelyRecurrencePatternType` | [MinutelyRecurrencePatternTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/minutelyrecurrencepatterntypeenum.md) | Specifies the pattern type with which minutely recurrences happen. Valid values include Interval. |

## Related Items

- [Perform a Campaign](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/performing_a_campaign_via_the_web_service_api.md)
