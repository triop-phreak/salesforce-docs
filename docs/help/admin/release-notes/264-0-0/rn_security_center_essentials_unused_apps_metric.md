---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d028bc92cbe17ac7853ce17ee1db11b96d239c1ebc436f47b12aa567879a4ec
title: Monitor Unused Apps in Security Center Essentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_center_essentials_unused_apps_metric.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_center_essentials_unused_apps_metric.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea6bfda8a3033ea5c3a5b4743fbcbe853319d9f197eac1568e235253be2ab937
description: Identify connected apps and external client apps that haven't been used recently in your org. The Unused Apps metric in Security Center Essentials tracks connected apps and external client apps that haven't been used in more than 90 days, including apps with no recorded use. An unused app isn't necessarily disabled, so enabled apps can appear in the metric too. Review unused apps to determine whether they are still needed. Set up an alert to get notified when the number of unused apps changes.
products:
  - Cross Cloud
release: "264"
---
# Monitor Unused Apps in Security Center Essentials

Identify connected apps and external client apps that haven't been used recently in your org. The Unused Apps metric in Security Center Essentials tracks connected apps and external client apps that haven't been used in more than 90 days, including apps with no recorded use. An unused app isn't necessarily disabled, so enabled apps can appear in the metric too. Review unused apps to determine whether they are still needed. Set up an alert to get notified when the number of unused apps changes.

**Where:** This change applies to Lightning Experience in all editions.

**When:** This feature is available in December 2026.

**Who:** Security Center Essentials is available to customers at no additional cost. Licensed Security Center customers continue to use the full-featured, multitenant version. If your org upgrades from Security Center Essentials to the full version of Security Center, all historical metrics data is transferred. To view Security Center Essentials, users need the View Security Center Pages permission.

**How:** From the App Launcher, select Security Center. Security Center Essentials appears. From the **Dashboard** tab, expand the **Configuration** list and select the **Unused Apps** metric.

The metric's **Totals Per Day** view shows a 30-day trend chart of the daily number of unused apps, split by connected apps and external client apps.

The **Totals by Date** table lists the unused apps for the date that you select. Filter the table results by column name if needed. For further analysis, you can download the data as a .csv file. To refresh the data, click **Update Data**.

To receive alerts about unused apps, click the **Alert Settings** tab to configure in-app or email alerts.

![Security Center Essentials Dashboard showing a 30-day stacked bar chart of unused connected apps and external client apps, and a Totals by Date table of unused apps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sc_security_center_essentials_unused_apps_metric.png)