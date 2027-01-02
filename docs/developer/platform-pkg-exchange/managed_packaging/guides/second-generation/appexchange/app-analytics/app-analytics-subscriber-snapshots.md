---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91f783746d3eb1bbb7cc015c7abdb11efaa9fc59c2a9c123c6d312ad8cf0118a
title: Subscriber Snapshots
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/appexchange/app-analytics/app-analytics-subscriber-snapshots.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-subscriber-snapshots.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 300d209840e76d2ac3eedc4edd2721f5e394e5881fcf4f5eda802f2bf1f71735
products:
  - AppExchange
---

# Subscriber Snapshots

Subscriber snapshots give you a point-in-time summary of subscriber activity. Use subscriber snapshots to see usage trends by org and package.

**note:** AgentExchange App Analytics is subject to certain usage restrictions, as described in the [AgentExchange Program Policies](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/alliance-agreements-and-terms/salesforce-partner-program-policies.pdf).

AgentExchange App Analytics takes a daily snapshot of org, package, and custom entity data. Snapshots are captured daily at 00:00 UTC and become available for download immediately. You request a date and time, or range of dates and times, and you receive one snapshot per valid date and time requested. For example, if on April 7, 2023 you request a date and time range of `StartTime=2023-04-04T00:00:00Z EndTime=2020-04-07T00:00:00Z`, you receive three snapshots, one for each completed day.

| Field                     | Description                                                                                                                                                                                 |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| attribute_name            | Represents a characteristic of a custom entity, managed package, package version, or org. Example: `UsersWithMFA`                                                                           |
| attribute_value           | A string that represents a characteristic or measure of an `attribute_name`. Examples: <ul><li>`0.570`</li><li>`1.000`</li><li>`Acme, Inc.`</li><li>`Active`</li><li>`Deprecated`</li></ul> |
| count                     | Total records for the custom entity in that org on the specified snapshot date.                                                                                                             |
| custom_entity             | The developer name of the component or custom object. Examples: <ul><li>`Amount`</li><li>`Travel_Expense`</li></ul>                                                                         |
| date                      | The subscriber snapshot date requested, in `YYYY-MM-DDT00:00:00Z` format. Each point-in-time snapshot is captured at `00:00 UTC` on the date specified. Example: `2023-04-04T00:00:00Z`     |
| managed_package_namespace | Namespace of the package. Example: `sfdx_isv_pkg001`                                                                                                                                        |
| organization_edition      | The name of the Salesforce edition the subscriber org is using. Examples: <ul><li>`Developer Edition`</li><li>`Enterprise Edition`</li><li>`Unlimited Edition`</li></ul>                    |
| organization_id           | The 15-character ID of the subscriber org. Example: `00D4m000000Td8Y`.                                                                                                                      |
| organization_name         | The name of the subscriber org. Example: `My_Org`.                                                                                                                                          |
| organization_status       | The paid status of the subscriber org. Examples: <ul><li>`ACTIVE`</li><li>`DEMO`</li><li>`FREE`</li><li>`TRIAL`</li></ul>                                                                   |
| package_id                | The ID of the managed package. Example: `033xx00000000CI`.                                                                                                                                  |
| package_version_id        | The ID of the managed package version. Example: `04t6A0000004eytQAA`.                                                                                                                       |

The `attribute_name` and `attribute_value` fields are a `key-value` pair. Each pair has a specific scope. Some pairs provide org-level metadata, and others provide custom entity, managed package, or package version metadata,

Interpret these two fields in tandem using the information in this table.

**note:** As of Spring ’25, trial orgs aren’t included in subscriber snapshot MFA data.

| attribute_name | Description                                                                                                                                                                                                                                                                                                                                                       | attribute_value                                         | Scope                                                                                                                                             |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `UsersWithMFA` | Represents the percentage of your unique, standard users who enabled multi-factor authentication (MFA) using one of these methods.<ul><li>User permission sets</li><li>Profile permission sets</li><li>High-assurance session security level</li></ul>The corresponding `attribute_value` is always between 0 and 1, where 0 represents 0% and 1 represents 100%. | Percent Examples: <ul><li>0.060</li><li>0.940</li></ul> | Org-level. For all packages installed into an active or demo org, the same org-level `UsersWithMFA` percent repeats on every package version row. |
