---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32f3d23772e35697ba2ec3c9a318ee0d7301414215033344df2a067824dd0253
title: Security Center Essentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_security_center_essentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_essentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0320ca75f1014c2098d5082080c234cafb2c11a1ce695f3e99e9e968174e8572
description: Security Center Essentials offers several new Permissions metrics and a Response Log that lets you track automated threat containment actions taken to protect your org, all at no additional cost.
products:
  - Cross Cloud
release: "264"
---
# Security Center Essentials

Security Center Essentials offers several new Permissions metrics and a Response Log that lets you track automated threat containment actions taken to protect your org, all at no additional cost.

- **[Get Permissions Metrics in Security Center Essentials](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_center_essentials_permissions_metrics.htm&release=264.0.0&type=5)**  
    Security Center Essentials has several new Permissions metrics. Use them to enhance your organization's security posture and ensure that users have appropriate system access.
- **[Track Automated Security Responses in Security Center Essentials](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_center_essentials_response_log.htm&release=264.0.0&type=5)**  
    Salesforce Security automatically takes containment action when it detects a threat, and the Response Log in Security Center Essentials records every completed response in detail. Each entry shows the action type, status, affected entity, and timestamps for the detection and the response. The read-only log helps you quickly distinguish resolved threats from issues that still need attention.
- **[Monitor External Client App Configurations in Security Center Essentials](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_center_essentials_external_client_apps_metric.htm&release=264.0.0&type=5)**  
    Security Center Essentials includes an External Client Apps metric for tracking external client app configurations in your org. The metric provides detailed visibility into authentication and security policy settings—including authorization dates, granted scopes, and usage data—for each external client app. Alerts notify you when external client apps are added or removed.
- **[Monitor Unused Apps in Security Center Essentials](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_center_essentials_unused_apps_metric.htm&release=264.0.0&type=5)**  
    Identify connected apps and external client apps that haven't been used recently in your org. The Unused Apps metric in Security Center Essentials tracks connected apps and external client apps that haven't been used in more than 90 days, including apps with no recorded use. An unused app isn't necessarily disabled, so enabled apps can appear in the metric too. Review unused apps to determine whether they are still needed. Set up an alert to get notified when the number of unused apps changes.

#### See Also

- [_Trailhead:_ Security Center Essentials: Quick Look](https://trailhead.salesforce.com/content/learn/modules/security-center-essentials-quick-look)