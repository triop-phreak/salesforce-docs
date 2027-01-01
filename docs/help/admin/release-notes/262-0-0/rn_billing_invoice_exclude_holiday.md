---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 003184cc55bef25ab6bc1803e87c777e3c20c7d2adb59b936bc79bb0654e9247
title: Start Daily and Weekly Invoice Schedules on Working Days
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_billing_invoice_exclude_holiday.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_invoice_exclude_holiday.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9715ea76dd6b1db00b56ad0ade044d5400994f04ba963a2dc479f3b388dba3f8
description: Configure daily and weekly invoice runs to start on working days. Along with monthly schedules, daily and weekly invoice runs can now start on a working day if the original date falls on a holiday or weekend.
products:
  - Cross Cloud
release: "262"
---
# Start Daily and Weekly Invoice Schedules on Working Days

Configure daily and weekly invoice runs to start on working days. Along with monthly schedules, daily and weekly invoice runs can now start on a working day if the original date falls on a holiday or weekend.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced or Revenue Cloud Billing license.

**Who:** To schedule invoice runs, you need the Billing Admin or the Billing Operations User permission set.

**How:** From the App Launcher, find and select **Billing Batch Scheduler**. To schedule daily and weekly invoice runs that exclude holidays and weekends, click **New Invoice Scheduler**, and then select **Exclude holidays and weekends** while configuring the daily or weekly batch run.

#### See Also

- [_Salesforce Help_: Generate Invoices Automatically Based on Billing Schedules](https://help.salesforce.com/s/articleView?id=ind.billing_automate_invoice_run_schedules.htm&language=en_US)