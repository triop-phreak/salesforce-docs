---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 303d7ba2ede83975cdb2ef79e6cc99df220e026f9f98ae7bd03c47eaaa3daf1d
title: Configure Audit Log Retention in Anypoint Platform
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/access-management/audit-log-retention.md
canonical_url: https://docs.mulesoft.com/access-management/audit-log-retention
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c04b763f2bc691639e05e40bc89ba128183d19d0cb39aa8875da2c6c9278e026
description: MuleSoft Documentation Site
products:
  - Access Management
latest: true
---
---
product: Access Management
version: master
---

# Configure Audit Log Retention in Anypoint Platform

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Control how long audit logs are kept to meet compliance and storage requirements. New organizations
default to one year. Organizations created before July 10, 2023, default to six years. Users with
**Audit Log Config Manager** and **Organization Administrator** permissions can configure the
retention period in Access Management.

Download your logs periodically to maintain your log files for longer than six years. To find your
organization’s audit log retention period, view the retention setting in your root organization’s
settings, or use the [Audit Logging API](https://dev-portal.mulesoft.com/apis/audit-log-query.html).

When you configure a retention period:

- You can specify a retention period between 30 and 2190 days.

- The date the new retention period takes effect must be a minimum of seven days from the current
  date.

- Configuring a new retention period affects your organization’s compliance policy.

## Before You Begin

Make sure your account has these permissions:

- **Audit Log Config Manager**

- **Organization Administrator** (required only if you’re using the user interface to set retention.
  You don’t need this permission if you’re using the API.)

Your organization must also have **Try new features** or the Teams feature enabled in Access
Management.

## Configure Audit Log Retention Period

Set the number of retention days for the audit log and schedule the date it takes effect.

1.  Sign in to Anypoint Platform using an account that has the Organization Administrator and Audit
    Log Config Manager permissions.

2.  Select **Access Management** from the ![gear icon](/mulesoft/current/en-us/access-management/_images/gear.svg) menu.

3.  In the **Business Groups** menu, select your root organization.

4.  Click the **Settings** tab.

5.  Next to **Audit Log Retention Period**, click the pencil icon.

6.  In the **Days** field, enter a value between 30 and 2190.

7.  In the **Date Effective** field, select the date to start the new retention period on.

8.  Click **Save Changes**.  
    A warning appears, confirming your new retention period and effective date.

9.  Click **Confirm**.  
    The new audit log retention period takes effect on the date you specified at 00:00:00 UTC.

## See Also

- [Audit Logging in Anypoint Platform](https://docs.mulesoft.com/access-management/audit-logging)

- [Audit Logging API](https://dev-portal.mulesoft.com/apis/audit-log-query.html)
