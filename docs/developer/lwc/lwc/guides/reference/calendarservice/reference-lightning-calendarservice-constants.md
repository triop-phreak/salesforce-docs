---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39903d47a19f0a758a0540a05b8ebbc6217c1a5f0a47020187a3bbc2e49c68d1
title: CalendarService Constants
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/calendarservice/reference-lightning-calendarservice-constants.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-calendarservice-constants.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b39300c61fc9d50b1095678dde34b86f5ab2fbd663a50fcc82ab0cc48f1f1f41
products:
  - Salesforce Platform
---
# CalendarService Constants

CalendarService defines and uses several constants. Each of the following constants enumerates the accepted string values for the associated properties.

## Constant Names and Values

All of the following constants are available as properties on an instance of CalendarService.

| Constant Names        | Accepted Values                                                              | Description                                                                      |
| --------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `EventAvailability`   | "Busy", "Free", "Tentative"                                                  | Correlates with the `availability` property on the `Event` object.               |
| `EventStatus`         | "Cancelled", "Confirmed", "Tentative"                                        | Correlates with the `status` property on the `Event` object.                     |
| `ParticipantRole`     | "Required", "Optional", "Unknown"                                            | Correlates with the `role` property on the `Participant` object.                 |
| `ParticipantStatus`   | "Accepted", "Declined", "Pending", "Tentative", "Unknown"                    | Correlates with the `status` property on the `Participant` object.               |
| `RecurrenceFrequency` | "Daily", "Weekly", "Monthly", "Yearly"                                       | Correlates with the `frequency` property on the `RecurrenceRule` object.         |
| `Weekday`             | "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday" | Correlates with the `dayOfTheWeek` property on the `RecurrenceDayOfWeek` object. |
| `Span`                | "ThisEvent", "ThisAndFollowingEvents"                                        | Correlates with the `span` property on the `CalendarServiceOptions` object.      |

## CalendarServiceFailureCode

Correlates with the `code` property on the `CalendarServiceFailure` object.

| Accepted Value           | Description                                                                                                                                  |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| "USER_DENIED_PERMISSION" | A user denied permission to calendar access when prompted.                                                                                   |
| "NOT_FOUND"              | A specified item (either a calendar or an event) wasn’t found.                                                                               |
| "SERVICE_NOT_ENABLED"    | CalendarService isn’t enabled and can’t be used.                                                                                             |
| "UNKNOWN_REASON"         | An error has occurred in the native code that isn’t permission-based. More information is available in the `CalendarServiceFailure` message. |
