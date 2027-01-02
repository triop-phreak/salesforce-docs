---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66ef4d9c352fd54b95d6c0220c2e4865c3cd8eeaad9b447de6324f21011b7f50
title: Record Alerts APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/record-alerts-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/record-alerts-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41435b1c673f0f73cabd1913d43095c75fba5f5bd4988cc7f8b1dc8d46077969
products:
  - Industry Solutions
---

# Record Alerts APIs

Use the Record Alerts Business APIs to give users a seamless API experience for Record Alerts.

The Record Alerts API allows you to retrieve a list of active record alerts created on the Salesforce object records. As alerts generate, you can perform an action to snooze the alerts for a specified time or dismiss them.

**note:** The Record Alert system doesn’t support sending of SMS, email, or push based alerts to users.

Available resources are:

| Resource                                                                                                                            | Description                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [`/recordalerts`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/record-alerts/connect-resources-get-record-alerts.md)                                                   | Retrieve a list of active record alerts.                                        |
| [`/recordalerts/id/${alertId}/actions`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/record-alerts/connect-resources-internal-record-alerts-actions.md)                | Dismiss or snooze an internal record alert.                                     |
| [`/recordalerts/externalId/${sourceSystemId}/actions`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/record-alerts/connect-resources-external-record-alerts-actions.md) | Dismiss or snooze an external record alert.                                     |
| [`/recordalerts/batch`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/record-alerts/connect-resources-get-bulk-record-alerts.md)                                        | Retrieve bulk record alerts.                                                    |
| [`/recordalerts/ids/actions`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/record-alerts/connect-resources-internal-bulk-alerts-actions.md)                            | Snooze bulk internal record alerts for a specified time period or dismiss them. |
| [`/recordalerts/externalIds/actions`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/record-alerts/connect-resources-external-bulk-alerts-actions.md)                    | Snooze bulk external record alerts for a specified time period or dismiss them. |

- **[REST Reference](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/record-alerts-apis-rest-references.md)**

  You can access Record Alerts APIs using REST endpoints. These REST APIs follow similar conventions as Connect REST APIs.
