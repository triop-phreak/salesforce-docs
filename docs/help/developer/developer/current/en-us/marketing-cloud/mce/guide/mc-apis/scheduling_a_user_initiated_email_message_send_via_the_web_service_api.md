---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9eb0955a51e97861e377fdd9bf0dafd50ff9f18df4ca2d3a50672789caf8f14d
title: Schedule a User-Initiated Email Message Send
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/scheduling_a_user_initiated_email_message_send_via_the_web_service_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/scheduling_a_user_initiated_email_message_send_via_the_web_service_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5dd5ed1049aa847c22f8a305acb29fc76432393b252c6f45de10aebf7eaf2d1
products:
  - Marketing Cloud Engagement
---
# Schedule a User-Initiated Email Message Send

This page contains information regarding scheduling a user-initiated email send via the SOAP API.

## Why Schedule a User-Initiated Email Message Send

You can schedule a user-initiated email message send to go to the customer at a specified point in the future. You can use this to delay subscriber notification until an appropriate time or time an email send to coincide with a larger event.

## How To Schedule a User-Initiated Email Message Send

Use the sample code below as a model to construct your own API calls to schedule an email send.

When scheduling an email send, you can’t specify a time for the send that occurs before the current time. All email sends must be scheduled for a time after the current time.

### Sample .NET Code

```
string sStatus = String.Empty;
string sMessage = String.Empty;
string sRequestID = String.Empty;
//Create a Schedule Definition to send tomorrow (same time) and end three days from now
ScheduleDefinition sd = new ScheduleDefinition();
sd.StartDateTime = DateTime.Now.AddDays(1);
sd.StartDateTimeSpecified = true;
sd.EndDateTime = DateTime.Now.AddDays(3);
sd.EndDateTimeSpecified = true;
sd.Occurrences = 3;
sd.OccurrencesSpecified = true;
sd.RecurrenceType = RecurrenceTypeEnum.Daily;
sd.RecurrenceTypeSpecified = true;
sd.RecurrenceRangeType = RecurrenceRangeTypeEnum.EndOn;
sd.RecurrenceRangeTypeSpecified = true;
//Create a Daily Recurrence to do recurrence daily
DailyRecurrence dr = new DailyRecurrence();
dr.DailyRecurrencePatternType = DailyRecurrencePatternTypeEnum.Interval;
dr.DailyRecurrencePatternTypeSpecified = true;
dr.DayInterval = 1;
dr.DayIntervalSpecified = true;
sd.Recurrence = dr;
ScheduleResult[] sResults = client.Schedule(new ScheduleOptions(), "start", sd, new APIObject[] { esd }, out sStatus, out sMessage, out sRequestID);
```

## Related Items

[Schedule Method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/schedule.md)
