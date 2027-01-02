---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec46c68ac0dac519cc70a9b63bd668d96f97e3a3ed4061e0e76e777e50db866c
title: GetUpdatedResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-getupdated-getupdatedresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getupdated-getupdatedresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cccf19d76dbb43a1efa6ff0f698e5b87a4487f07d7e9a9e99b4d959a98421371
products:
  - Salesforce Platform
---

# GetUpdatedResult

The [`getUpdated()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getupdated.md) call returns a `GetUpdatedResult` object that contains information about each record that was inserted or updated within the given timespan. An `GetUpdatedResult` object has the following properties:

| Name                | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `id[]`              | ID       | Array of IDs of each object that has been updated.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `latestDateCovered` | dateTime | The timestamp (Coordinated Universal Time (UTC)—not local— time zone) of the last date covered in the [`getUpdated()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getupdated.md) call. If there is a value, it is less than or equal to [`endDate`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getupdated.md). A value here indicates that, for safety, you should use this value for the [`startDate`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getupdated.md) of your next call to capture the changes that started after this date but did not complete before the [`endDate`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getupdated.md) and were, therefore, not returned in the previous call. If Salesforce executes a long-running transaction on your instance, the value in this field is the start time of that long-running transaction until it completes. This is because a long-running transaction might affect your user data (for example, batch processing). |
