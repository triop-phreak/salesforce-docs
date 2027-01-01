---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8b0e3fc3492cef64a8b4151b0cfd70a2356912387b9df5876695437e9023f9c
title: Use Cases for Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_alerts_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_alerts_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56b9eefe3f64c4f11d5404e04569b626894859201dd648a5a8c2e0d47794b9ef
description: This page contains examples of custom alerts that you can create to monitor your tenant’s security.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Use Cases for Alerts

This page contains examples of custom alerts that you can create to monitor your tenant’s security.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Security Center. Read about Security Insights, Data Classification, and Who Sees What Explorer in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

## Threat Detection Score Alert

Set up a custom alert for Threat Detection events to ensure that you’re notified of potential breaches in your tenant’s security posture.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example More than one Threat Detection event can be a security risk. Create an alert for any increases to the Threat Detection event count so that you receive a notification whenever a Threat Detection event occurs. Trigger a flow on the TenantSecurityNotification object for this alert to create a Case record for the appropriate team to investigate. For more information, see [Threat Detection](https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_threat_detection.htm&type=5&language=en_US).

## Managed Packages Alert

Gain visibility into who installs packages to maintain your tenant’s security posture.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example Create an alert for managed package count increases to monitor who installs packages and when new packages are installed to determine a compliance or security threat. Trigger a flow on the TenantSecurityNotification object for this alert to create a record that’s submitted to the appropriate approval process that all packages undergo.

## Health Check Score Alert

Ensure that your Health Check score remains satisfactory with a custom alert.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example You want your Health Check score to consistently remain at 90% or above. Create a custom alert for Health Check Score decreases to ensure that you receive a notification whenever your score decreases. Then you can assess security threats and act to secure your tenant.

## Inactive Users Alert

Monitor user activity to ensure security compliance and help keep your tenant secure.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example Create an alert for increases to the inactive users count to ensure that former employees don’t have access to the tenant.

## Permissions Alert

Instead of periodically checking the assigned permissions for each tenant, create an alert. With this information you can reevaluate your tenant’s security posture.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example Monitoring how many users have the Modify All Data permission is more difficult as your tenant grows. Create an alert for this permission to receive a notification so that you know when the total users with the Modify All Data permission exceeds your specified threshold or increases. Trigger a flow on the TenantSecurityNotification object for this alert to integrate with an external security incident management system.