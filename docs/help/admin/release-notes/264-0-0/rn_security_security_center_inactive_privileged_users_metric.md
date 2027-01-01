---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f748cf060a38730b2b411dccce9ad83985f38f2b0e1ed8e36d74a7698e1e25e2
title: Monitor Inactive Privileged User Accounts in Security Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_security_center_inactive_privileged_users_metric.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_inactive_privileged_users_metric.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 384aaf60f9a4d18ebc4796fab192c4b8ab96047a23faee601c4cd2b9889d0e0f
description: Identify privileged user accounts that haven't been used recently across your org's connected Salesforce tenants. The Inactive Privileged Users metric in Security Center tracks users with the System Administrator profile who either haven't logged in for more than 90 days or have never logged in. Review these accounts to decide whether to remove or reduce these users' access. Set up an alert to get notified when a user account hits the inactive threshold.
products:
  - Cross Cloud
release: "264"
---
# Monitor Inactive Privileged User Accounts in Security Center

Identify privileged user accounts that haven't been used recently across your org's connected Salesforce tenants. The Inactive Privileged Users metric in Security Center tracks users with the System Administrator profile who either haven't logged in for more than 90 days or have never logged in. Review these accounts to decide whether to remove or reduce these users' access. Set up an alert to get notified when a user account hits the inactive threshold.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Security Center license.

**When:** This feature is available in November 2026.

**How:** Open Security Center from the App Launcher. From the **Dashboard** tab, expand the **User** list, and select the **Inactive Privileged Users** metric.

The metric's **Totals Per Day** view shows a 30-day trend chart of the daily number of inactive privileged users.

The metric's **Totals Per Tenant** view shows a bar chart with the number of inactive privileged users in each connected tenant for the selected date.

In both views, the **Totals by Date** table lists the affected users for the date that you select. Use the table's filter and download controls to investigate further. To refresh the data, click **Update Data**.

To receive alerts about inactive privileged users, click the **Alert Settings** tab to configure in-app or email alerts by tenant.

![Security Center Dashboard showing the Inactive Privileged Users metric with a 30-day trend chart that rises from zero to two users, and a Totals by Date table listing two inactive privileged users on November 6](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sc_security_center_inactive_privileged_users_metric.png)

#### See Also

- [_Salesforce Help:_ Security Center Metrics](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.security_center_metrics_reference.htm&type=5)