---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c3bffad188d94a856ef8d0b84e938fe732ef9a3930582b86e96e32565ec8c43
title: Monitor External Client App Configurations in Security Center Essentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_center_essentials_external_client_apps_metric.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_center_essentials_external_client_apps_metric.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fac8736931e6e11be35acb957bf51fe0982e83b1eef9d8e3a7d94ab3c3932246
description: Security Center Essentials includes an External Client Apps metric for tracking external client app configurations in your org. The metric provides detailed visibility into authentication and security policy settings—including authorization dates, granted scopes, and usage data—for each external client app. Alerts notify you when external client apps are added or removed.
products:
  - Cross Cloud
release: "264"
---
# Monitor External Client App Configurations in Security Center Essentials

Security Center Essentials includes an External Client Apps metric for tracking external client app configurations in your org. The metric provides detailed visibility into authentication and security policy settings—including authorization dates, granted scopes, and usage data—for each external client app. Alerts notify you when external client apps are added or removed.

**Where:** This change applies to Lightning Experience in all editions.

**When:** This feature is available in December 2026.

**Who:** Security Center Essentials is available to customers at no additional cost. Licensed Security Center customers continue to use the full-featured, multitenant version. If your org upgrades from Security Center Essentials to the full version of Security Center, all historical metrics data is transferred. To view Security Center Essentials, users need the View Security Center Pages permission.

**How:** From the App Launcher, select Security Center. Security Center Essentials appears. Expand the **Configuration** list, and select the **External Client Apps** metric.

The metric's **Changes** view shows a 30-day trend chart of daily changes to external client app configurations and a detail table with app attributes. Click **View Details** for more information on SAML and OAuth configurations.

The metric's **All-Data** view shows the same data for all currently configured external client apps.

To receive alerts when the count of external client apps increases or decreases, click the **Alert Settings** tab to configure in-app or email alerts.

![Security Center Essentials Configuration metrics category showing the External Client Apps metric with a 30-day trend chart and a table of external client app changes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sc_security_center_essentials_external_client_apps_metric.png)