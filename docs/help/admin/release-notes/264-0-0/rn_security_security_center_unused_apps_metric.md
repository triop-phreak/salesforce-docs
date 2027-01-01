---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8eb1397d35f5d42ce45017a680395b543d17deab7c9ebc1e2b9f44a0a78d2cba
title: Monitor Unused Apps in Security Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_security_center_unused_apps_metric.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_unused_apps_metric.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9311ff32bd302d1bd5b72e0923e83123b37ee694544965c0a069a2ae35903f9f
description: Identify connected apps and external client apps that haven't been used recently across your org's connected Salesforce tenants. Security Center's Unused Apps metric tracks connected apps and external client apps that haven't been used in more than 90 days, including apps with no recorded use. An unused app isn't necessarily disabled, so enabled apps can appear in the metric too. Review unused apps to determine whether they are still needed. Set up an alert to get notified when the number of unused apps changes.
products:
  - Cross Cloud
release: "264"
---
# Monitor Unused Apps in Security Center

Identify connected apps and external client apps that haven't been used recently across your org's connected Salesforce tenants. Security Center's Unused Apps metric tracks connected apps and external client apps that haven't been used in more than 90 days, including apps with no recorded use. An unused app isn't necessarily disabled, so enabled apps can appear in the metric too. Review unused apps to determine whether they are still needed. Set up an alert to get notified when the number of unused apps changes.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Security Center license.

**When:** This feature is available in December 2026.

**How:** Open Security Center from the App Launcher. From the **Dashboard** tab, expand the **Configuration** list and select the **Unused Apps** metric.

The metric's **Totals Per Day** view shows a 30-day trend chart of the daily number of unused apps, split by connected apps and external client apps.

The metric's **Totals Per Tenant** view shows the number of unused apps in each connected tenant.

In both views, the **Totals by Date** table lists the unused apps for the date that you select. Filter the table results by column name if needed. For further analysis, you can download the data as a .csv file. To refresh the data, click **Update Data**.

To receive alerts about unused apps, click the **Alert Settings** tab to configure in-app or email alerts by tenant.

![Security Center Dashboard showing a 30-day stacked bar chart of unused connected apps and external client apps, and a Totals by Date table of unused apps for May 3, 2026.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sc_security_center_unused_apps_metric.png)

#### See Also

- [_Salesforce Help:_ Security Center Metrics](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.security_center_metrics_reference.htm&type=5)