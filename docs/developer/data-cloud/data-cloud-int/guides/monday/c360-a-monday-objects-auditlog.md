---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb2b65e814bc793f485d7dfe104eb5e960b878dabc4c624da84c2a093f44349e
title: Monday Connector Objects (auditlog Schema)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/monday/c360-a-monday-objects-auditlog.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-monday-objects-auditlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fdfe731343a278d35cd69e8bb66f7423012b6b62fc9ba747365c37d7a8b4c0f
products:
  - Data 360
---
# Monday Connector Objects (auditlog Schema)

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Objects Supported

| Name                    | Description                                                                                             |
| ----------------------- | ------------------------------------------------------------------------------------------------------- |
| [AuditLogs](#auditlogs) | Retrieves the audit log events for a specific board, providing a detailed history of actions performed. |

## AuditLogs

| Name             | Type     | ReadOnly | References | FilterOnly | Description                                                                                                        |
| ---------------- | -------- | -------- | ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------ |
| Timestamp        | Datetime | False    |            | No         | The date and time when the event occurred, recorded in a standard datetime format.                                 |
| AccountId        | String   | False    |            | No         | The unique identifier of the account that initiated the event, used to track account-level activity.               |
| UserId           | Int      | False    |            | No         | The unique identifier of the user who initiated the event, enabling user-specific auditing.                        |
| Event            | String   | False    |            | No         | The specific action or operation that was performed, such as 'Login', 'Update', or 'Delete'.                       |
| Slug             | String   | False    |            | No         | A human-readable identifier for the event, often used for categorization or reference.                             |
| IpAddress        | String   | False    |            | No         | The IP address from which the event was initiated, useful for tracking geographic location or security purposes.   |
| UserAgent        | String   | False    |            | No         | The user agent string of the client initiating the event, providing details about the browser or application used. |
| ClientName       | String   | False    |            | No         | The name of the software client used to initiate the event, such as 'Chrome', 'Postman', or 'CustomApp'.           |
| ClientVersion    | String   | False    |            | No         | The version number of the software client, used to identify the specific release or build of the application.      |
| OsName           | String   | False    |            | No         | The name of the operating system on the client device, such as 'Windows', 'macOS', or 'Linux'.                     |
| OsVersion        | String   | False    |            | No         | The version number of the operating system running on the client device, such as 'Windows 10' or 'Ubuntu 22.04'.   |
| DeviceName       | String   | False    |            | No         | The name of the device from which the event originated, such as 'John's Laptop' or 'Workstation01'.                |
| DeviceType       | String   | False    |            | No         | The type of device used, such as 'Desktop', 'Laptop', 'Tablet', or 'Smartphone'.                                   |
| ActivityMetadata | String   | False    |            | No         | Additional metadata or contextual information related to the event, providing further details about the activity.  |

[Return to Top](#objects-supported)
