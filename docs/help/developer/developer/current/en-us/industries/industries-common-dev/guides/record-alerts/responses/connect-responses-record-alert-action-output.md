---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f15264bf1b0ad6e2364c1d729a68a53894c9983d6aa38e2617078da5fd62a77
title: Record Alert Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/responses/connect-responses-record-alert-action-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-alert-action-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db3817e33bb214e4ce231512227bca62f056b4678504b65179f7ccb98362811d
products:
  - Industry Solutions
---

# Record Alert Action

Output representation of the record alert action.

| Property Name       | Type                                                            | Description                                                   | Filter Group and Version | Available Version |
| ------------------- | --------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------ | ----------------- |
| `recordAlert`       | [Record Alert](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-alert.md)               | Record alert on which an action is performed.                 | Small, 53.0              | 53.0              |
| `recordAlertErrors` | [Record Alert Error](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-alert-error.md)[] | Lists any errors returned by the record alert action request. | Small, 55.0              | 55.0              |
| `status`            | String                                                          | Specifies the status of the request.                          | Small, 55.0              | 55.0              |
