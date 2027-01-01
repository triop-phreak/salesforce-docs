---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85335859a65af2e8a3ab168bf271f01cc7e3bfcc61b238b0841491b4e7064319
title: Monitor External Client App Configurations in Security Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_security_center_external_client_apps_metric.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_external_client_apps_metric.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61c25ff1c11b5d9a09e67994c059d9a6a64a24650e5e6888aaab8d958e3bd692
description: Security Center includes an External Client Apps metric for tracking external app configurations across your organization's connected Salesforce tenants. The metric provides detailed visibility into authentication and security policy settings—including authorization dates, granted scopes, and usage data—for each tenant where apps are installed. Alerts notify you when external client apps are added or removed.
products:
  - Cross Cloud
release: "264"
---
# Monitor External Client App Configurations in Security Center

Security Center includes an External Client Apps metric for tracking external app configurations across your organization's connected Salesforce tenants. The metric provides detailed visibility into authentication and security policy settings—including authorization dates, granted scopes, and usage data—for each tenant where apps are installed. Alerts notify you when external client apps are added or removed.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Security Center license.

**When:** This feature is available in mid-September 2026.

**How:** Open Security Center from the App Launcher, expand the **Configuration** list, and select the **External Client Apps** metric.

The metric's **Changes** view shows a 30-day trend chart of daily changes to external client app configurations and a detail table with app attributes. Click **View Details** for more information on SAML and OAuth configurations.

The metric's **All-Data** view shows the same data by tenant for all currently configured external client apps.

To receive alerts when the count of external client apps increases or decreases, click the **Alert Settings** tab to configure in-app or email alerts by tenant.

![Security Center Configuration metrics category showing four external client apps added on August 28](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sc_security_center_external_client_apps_metric.png)

#### See Also

- [_Salesforce Help:_ Security Center Metrics](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.security_center_metrics_reference.htm&type=5)