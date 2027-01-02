---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e358c4fa917bc905284fb17d43180c941a259ba691e90046728ba8afa62d6769
title: Waitlist Participants (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/scheduler-error-codes/waitlistparticipants-patch.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/waitlistparticipants-patch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0147cdf66fb462d4e65ee8a140abc96aa82f30142ab136ce7ac74bbb73be68a2
products:
  - Scheduler
---

# Waitlist Participants (PATCH)

Contains the error codes and error code messages related with Salesforce Scheduler API for the `waitlist/participants` (PATCH) resource.

This table lists HTTP response code descriptions that are unique to this resource.

|HTTP Response Code|Error Code|Description|
|------------------|----------|-----------|
|400|`API_DISABLED_FOR_ORG`|The Drop In Appointments setting isn't enabled in your org. Ask your Salesforce admin to enable the setting.|
|400|`INSUFFICIENT_ACCESS`|The calling user doesn't have access to Lobby Management. Assign a lobby management permission set, such as Facility Manager or Queue Manager, to the user.|
|400|`INVALID_API_INPUT`|One of: `waitlistParticipantId` is missing or empty; `waitlistParticipantId` doesn't match a waitlist participant whose `Status` is `Unassigned`; `targetPosition` is missing; `targetPosition` is `0`, a negative value other than `-1`, or otherwise invalid.|
|400|`JSON_PARSER_ERROR`|The `targetPosition` value isn't a number, or the value is outside the signed 32-bit integer range.|
|405|`METHOD_NOT_ALLOWED`|The request used an HTTP method other than `PATCH`.|

