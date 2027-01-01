---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e31e86d48eab6643c9f2a8fedaa32bfab313ec46c871ad00896d47691afa98c2
title: Resolve Security Anomalies with Security Center with Agentforce (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_agent_resolve_anomalies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_agent_resolve_anomalies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2909158ff3ef6289be3bbb6485bab4a9b6fe2b4929076ce41b365147d745ca0
description: Security Center with Agentforce uses Event Monitoring and Security Center data to identify potential security incidents. When an incident is identified, Agentforce creates an Investigation record that includes the incident data and a suggested remediation plan.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Resolve Security Anomalies with Security Center with Agentforce (Beta)

Security Center with Agentforce uses Event Monitoring and Security Center data to identify potential security incidents. When an incident is identified, Agentforce creates an Investigation record that includes the incident data and a suggested remediation plan.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Security Agent is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

The Investigations tab in your Security Center setup provides a visual overview of every new, in-progress, and resolved investigation in your org. The Average Resolution value provides details about average incident resolution time and which way that value is trending: shorter or longer than the previous 30-day average. The calculation only appears after at least 60 days of data is available.

![Investigations section showing that the average resolution time is being calculated, with a message indicating the 30-day average resolution time will appear here when completed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/agentforcein_in_security_center_time_to_resolution.png)

Click an investigation card to open a workspace that includes:

- Summary – Details such as the type of Event Monitoring incident that occurred, the impacted instances, the Investigation ID, and risk score. There are three risk categories scored out of 100: low risk (0–49), medium risk (50–74), and high risk (75–100).
- Detected Anomalies – Related anomalies from the same user session or user activity within the following 24 hours.
- Incident Timeline – What happened before, during, and after an anomaly was detected.
- Remediation Plan – A custom, step-by-step plan for resolving the incident. These plans provide standardized guidance to help you contain the immediate threat and prioritize the most critical actions to close security gaps.

![Investigation card example, session hijack](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/agentforcein_in_security_center.png)

While viewing an investigation, you can use the Security Agent sidebar to ask natural-language questions for further clarification. The agent can provide deeper insights into specific user behaviors or quickly summarize complex log data.