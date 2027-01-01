---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10c142099475b3933a94b3979086e0855ce8b350106ba4849189f5b6dee67132
title: Address Implementation Health Risks with Advisements (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_advisements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_advisements.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 362388ac8ca5f15719209cdd9256da8a9f90c6e1b121fbc3d40a3dcfe44bad96
description: Advisements (Beta) delivers intelligent, org-specific recommendations to resolve implementation health issues before they cause critical incidents. Advisements include targeted findings, step-by-step remediation guidance, and automatic verification upon completion.
products:
  - Cross Cloud
release: "262"
---
# Address Implementation Health Risks with Advisements (Beta)

Advisements (Beta) delivers intelligent, org-specific recommendations to resolve implementation health issues before they cause critical incidents. Advisements include targeted findings, step-by-step remediation guidance, and automatic verification upon completion.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with a Signature Success plan.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Advisements is a pilot or beta service subject to the [Beta Services Terms at Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This functionality becomes available starting in Summer '26.

**Why:** Proactively identify and resolve configuration risks before they impact your org. Save time with automated detection and guided remediation instead of manual reviews. Your org is evaluated against a growing pool of 14+ advisements across four focus areas—you see only those triggered by your org's telemetry and configuration.

Focus areas include:

- **Tool/Feature Adoption:** Activate Proactive Monitoring and configure critical alerts for real-time visibility into org limits and high-risk activity. Enable the Licensing Events tool to control when Salesforce applies license provisioning to your org.
- **Configuration Cleanup and Modernization:** Migrate from retired Workflow Rules and Process Builder to Salesforce Flow. Replace outdated Visualforce pages with Lightning Web Components. Stop using the deprecated SOAP API login() method before its Summer '27 retirement.
- **Change Preparedness, Testing, and Deployment:** Deploy changes at off-peak hours. Run Scale Center after major deployments to catch performance bottlenecks. Use ApexGuru Insights to detect Apex code issues before they affect users.
- **Availability Best Practices:** Reduce risks to org stability and security posture. Enable SSO to enforce centralized identity policies. Turn on Security Health Check notifications to stay ahead of score changes. Use the hard-delete option for bulk API deletions to prevent Recycle Bin buildup from affecting database performance.

**How:** From Setup, in the Quick Find box, enter Advisements, and then select **Advisement Settings**. Turn on **Advisements (Beta)** and save. After enabling, access advisements from the App Launcher or from the Setup page. You receive a digest of open advisements via the in-app notification tray and Slack. If Agentforce and Data Cloud are enabled, you can also access advisements from the Setup agent experience.