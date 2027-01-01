---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b639bbe94ef53c80831c9f1e238e79bc46eea4331a48dd8f9ba4e876990cb17
title: Set Up Advisements (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advisements_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advisements_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 066c1449fd9c5966cca315178ef555e33ba6c6fef31d4a74f9b2b0cc9a1e1965
description: As a Salesforce admin, turn on Advisements (beta) from Setup to start generating org-specific health recommendations. If you use a cloned or custom Salesforce admin profile, also make Advisements (beta) visible in the App Launcher.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Set Up Advisements (Beta)

As a Salesforce admin, turn on Advisements (beta) from Setup to start generating org-specific health recommendations. If you use a cloned or custom Salesforce admin profile, also make Advisements (beta) visible in the App Launcher.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with a Signature Success plan</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Advisements is a pilot or beta service subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Turn on Advisements (beta), then access your org's open recommendations from the App Launcher or Setup.

1. From Setup, in the Quick Find box, enter Advisements, and then select **Advisements Settings**.
2. Turn on **Advisements (Beta)**.
3. Click **Save**.
    
    A confirmation message appears: “Advisements (Beta) is now enabled for your org.”
4. If you use a cloned or custom admin profile, make Advisements (beta) visible in the App Launcher.
    1. From Setup, in the Quick Find box, enter Profiles, select **Profiles**, and then select **Edit** next to the cloned or custom admin profile.
    2. In the Tab Settings section, find **Advisements (Beta)**. For **Advisements (Beta)**, select **Default On**.
    3. Click **Save**.

From the App Launcher, find and select **Advisements (Beta)** to review your org's open recommendations, or access **Advisements (Beta)** from Setup.

To access Advisements (beta) from the Setup agent experience, turn on Agentforce and Data Cloud for your org.

Not all advisements apply to every org—you see only the advisements that trigger based on your org's telemetry and configuration. Advisements (beta) sends notifications about open advisements to your in-app notification tray and Slack.