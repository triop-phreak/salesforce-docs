---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73c8ce6ea63058cb83d11ddcbf01b1501744cf56049a4280deafb14db060dc1a
title: Include and Exclude Insights from Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_ext_exclude_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_ext_exclude_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ec4a1c1004af60d9e2acbdc6140cc6890569fed1892d2a012c1f9d7971a5939
description: You can exclude entire insights or specific entries from an org’s risk-weighted scoring. Excluding an entire insight will omit that insight from being scored within the specific lens. Excluding an individual insight entry will omit the specific entry within the list from being scored. Consider, for example the Data Protection and Clasification lens, which includes an insight called profiles with access to high-risk fields. You can exclude risk profiles that aren't assigned to any user since these profiles don't contribute to the organization’s risk.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Include and Exclude Insights from Scoring

You can exclude entire insights or specific entries from an org’s risk-weighted scoring. Excluding an entire insight will omit that insight from being scored within the specific lens. Excluding an individual insight entry will omit the specific entry within the list from being scored. Consider, for example the Data Protection and Clasification lens, which includes an insight called profiles with access to high-risk fields. You can exclude risk profiles that aren't assigned to any user since these profiles don't contribute to the organization’s risk.

There are five risk rating options and each rating has a unique UI color. The suggested rating for an insight is marked "(Recommended)":

- Very High (Maroon)
- High (Red)
- Medium (Gold)
- Low (Green)
- Informational (Grey)

## Exclude Insights

Using the insight's Options menu you can exclude an individual insight from scoring.

1. Open the Options menu of the insight.
2. Select "Exclude Insight" or "Exclude Individual Insight Entries".
    
    If you selected "Exclude Individual Insight Entries", a modal is displayed that lists the individual entries for the insight. Check the checkbox next to each entry to be excluded and click Next.
3. Provide a reason for the exclusion and click Next.
4. Click “Yes, complete this Exclusion” to confirm the exclusion.
5. The modal closes and a banner is displayed at the top of Security Insights, indicating that a scoring policy change has been made and a new job must be run.
6. Click the "Analyze Again…" button to run a new job.

Once the job is complete, the insight or insight entries are excluded from risk-weighted scoring.

Excluding a scored insight impacts the achieved points of that category’s score and how the insight is displayed in the lens score bar. Excluded insights can be shown or hidden by clicking the Exclusion button. The button UI changes based on whether excluded insights and entries are displayed or hidden from view.

## Include Insights

Using the insight's Options menu you can include an excluded insight in scoring.

1. Open the Options menu of the insight to be included.
    
    For specific entry inclusion, the excluded entries are hashed and display an exclusion flag icon. Click the flag to open the inclusion modal.
2. A modal is displayed, listing the individual entries for the insight. Check the checkbox next to each entry to be included. Click Next and proceed to Step 3.
3. Select "Include Insight".
    
    A modal is displayed. Provide a reason for the inclusion and click Next.
4. Click “Yes, complete this Inclusion” to confirm the inclusion.
5. The modal closes and a banner is displayed at the top of Security Insights, indicating that a scoring policy change has been made and a new job must be run.
6. Click the “Analyze Again…” button to run a new job.

After the job is complete, the insight is included for risk-weighted scoring.