---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bb99a6ca82aa47a96487e5bb6ebf4fbba6038fabb133bdb09c205ecc29f808f
title: Tableau Next Dashboard for Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_tableau_next_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eb9a315b831e87c89d4049e4e1033ddc6f29dba23bf0c37aaadfc84de9bd71f
description: The Tableau Next dashboard for Referral Management gives referral leaders and coordinators a single, real-time view of the referral lifecycle from the moment a referral arrives to the completed appointment that realizes revenue. Built on Data 360 and included with Tableau Next Gen, the dashboard turns a traditionally opaque process into a measurable pipeline.
products:
  - Health
release: "264"
---
# Tableau Next Dashboard for Referral Management

The Tableau Next dashboard for Referral Management gives referral leaders and coordinators a single, real-time view of the referral lifecycle from the moment a referral arrives to the completed appointment that realizes revenue. Built on Data 360 and included with Tableau Next Gen, the dashboard turns a traditionally opaque process into a measurable pipeline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

## How It Works

The dashboard reads from Data 360, where referral data (based on clinical service requests and related records) is bundled through a data kit and modeled in a semantic layer for real-time analytics. High-level metrics appear at the top of the dashboard, with more granular detail below.

## Key Metrics on the Dashboard

Each category surfaces a different view of the referral pipeline.

- Turnaround time: average time between key milestones—referral received to appointment scheduled, to appointment date, and to appointment completed.
- Conversion and completion: the percentage of referrals that reach a booked appointment and a completed visit, plus a breakdown of referrals by process stage.
- Volume and sources: referral counts over time and by source, provider, and visit type, with internal-versus-external splits.
- Leakage: reasons referrals are rejected, referrals with no appointment, and out-of-network visits.

## Focus and Explore the Data

Beyond viewing the metrics, teams can shape the dashboard around their work and interrogate the data directly.

- Focus on the referrals that call for action. Apply filters such as source, coordinator, visit type, status, or facility, and adjust the time range to isolate a segment of the pipeline. By default, the dashboard shows the last month.
- Customize the layout and metrics. Users with the right permissions can rearrange, add, or remove metrics so the dashboard fits how their team works. High-level metrics stay near the top, with granular detail below. Editing dashboards requires Tableau Next licenses.
- Ask the AI Analytics Agent about referral data. Instead of building a report, users can ask a question in plain language (for example, which sources send the most referrals, or where referrals are stalling) and get an answer grounded in the org's data.
- Set how often data refreshes. The dashboard follows the Data Cloud pipeline schedule and refreshes about every 15 minutes by default. Admins can adjust the refresh frequency in Data 360.

## Referral Status Values

The dashboard groups referrals by their current status. Because status is a dynamic field, your org's values might differ from these defaults.

 
| Status | Description |
| --- | --- |
| New | A new referral that hasn't gone through any actions yet. |
| Accepted | The referral is accepted and ready for patient scheduling. |
| Processing | Automated processing is underway (for example, EBV or PA). |
| Awaiting-Response | Waiting on another system for updates. Requires a manual update later, but no immediate action. |
| Scheduled | An appointment is scheduled for the referral. |
| Manual-Required | The referral requires action from a human intake coordinator. |
| Rejected | The referral didn't pass acceptance, and the patient won't get an appointment. |
| Completed | The appointment associated with the referral is complete. |
| Closed - No Appointment | Outreach attempts were unsuccessful and no appointment was scheduled. |

- **[Get Started with the Tableau Next Dashboard for Referral Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_get_started.htm&release=264.0.0&type=5)**  
    Install the data kit, validate the data streams, deploy the app framework template, and turn on the dashboard in the Referral Management app to start tracking pipeline health, conversion, and revenue.

#### See Also

- [_Salesforce Help_: Create Effective Dashboards with Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5&language=en_US)