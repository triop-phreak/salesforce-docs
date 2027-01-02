---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbd8a4dbc8a8a51e736fba8ed31a7558a9074092709e0c865f250a8bb2fe84db
title: Apex Transactions and Governor Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/limits/apex-limits-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-limits-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 624ebc12ac1082240dd32013550b79d1b172076c9efa21d6c0dd505878b7cd07
products:
  - Salesforce Platform
---

# Apex Transactions and Governor Limits

Apex Transactions ensure the integrity of data. Apex code runs as part of atomic transactions. Governor execution limits ensure the efficient use of resources on the Lightning Platform multitenant platform.

Most of the governor limits are per transaction, and some aren’t, such as 24-hour limits.

To make sure Apex adheres to governor limits, certain design patterns should be used, such as bulk calls and foreign key relationships in queries.

- **[Apex Transactions](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-transaction.md)**


    An _Apex transaction_ represents a set of operations that are executed as a single unit. All DML operations in a transaction must complete successfully. If an error occurs in one operation, the entire transaction is rolled back and no data is committed to the database. The boundary of a transaction can be a trigger, a class method, an anonymous block of code, a Visualforce page, or a custom Web service method.

- **[Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.md)**


    Because Apex runs in a multitenant environment, the Apex runtime engine strictly enforces limits so that runaway Apex code or processes don’t monopolize shared resources. If some Apex code exceeds a limit, the associated governor issues a runtime exception that can’t be handled.

- **[Elastic Limits for Asynchronous Apex Jobs (Beta)](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-limits-elastic-limits.md)**


    To help avoid disruptions to your workflow, turn on elastic limits for asynchronous Apex jobs (beta). The setting supports throttled processing of asynchronous jobs above the standard rolling 24-hour limit, which prevents execution failures and limit exceptions if your org reaches or exceeds this limit.

- **[Set Up Governor Limit Email Warnings](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits-emails.md)**


    You can specify users in your organization to receive an email notification when they invoke Apex code that surpasses 50% of allocated governor limits. Only per-request limits are checked for sending email warnings; per-org limits like concurrent long-running requests are not checked. These email notifications do not count against the daily single email limit.

- **[Running Apex within Governor Execution Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-limits-tips.md)**


    When you develop software in a multitenant cloud environment such as the Lightning platform, you don’t have to scale your code, because the Lightning platform does it for you. Because resources are shared in a multitenant platform, the Apex runtime engine enforces some limits to ensure that no one transaction monopolizes shared resources.
