---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bf87ebb78854fa758a2481f8c075032d0f64b3fa19f31edbc87660b4aff90c0
title: Estimate Okta Event and User Volume for Security Mesh
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_security_mesh_okta_estimate.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_okta_estimate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7194e2a38943661d089423b12f5e35d2d0fac3b50809b6f9d3e805c53a93faf
description: Read Okta System Log event and user counts in the Okta Admin Console to calculate a daily average and expected monthly volume for Security Mesh.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Estimate Okta Event and User Volume for Security Mesh

Read Okta System Log event and user counts in the Okta Admin Console to calculate a daily average and expected monthly volume for Security Mesh.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Security Center license and Data 360</td></tr></tbody></table>

Verify that you have these Okta requirements before you begin.

- An Okta admin account with the Read-Only Administrator role. This role views both the System Log and users without modifying your org. You don't need Super Administrator permissions.
- Access to the Okta Admin Console at https://<your-org>-admin.okta.com
- A production Okta org that contains the data that you want to ingest into Security Mesh.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Accounts assigned only the Report Administrator role can view the System Log, but they lack permission to view users. For privilege details, search the Okta Help Center for "Administrator role comparison."

Estimate your data volume before you connect Okta to Security Mesh to gauge your expected ingestion volume. Gather System Log event counts across three time ranges (24 hours, 7 days, and 30 days) and record your user count.

1. In the Okta Admin Console, select **Reports**, and then select **System Log**. The System Log page opens.
2. Update the date and time range that you want to count, and adjust the time zone if needed.
3. To apply the time range, click **Search**.
4. Record the total **Events** count shown at the top of the events table (for example, **Events: 230**).
5. To review event distribution over time, use the **Count of events over time** bar chart. Hover over a bar to check the count for that period, or drag across several bars to narrow the time range.
6. Repeat the steps to update and apply the time range and record the count for each of these ranges: the last 24 hours, last 7 days, and last 30 days.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note The connector ingests all System Log events, regardless of event type. Okta retains System Log events for 90 days, so you can't count events from more than 90 days ago.
7. In the Okta Admin Console, go to **Directory**, select **People**, and record the number of users in your org.
8. Divide each event count by the number of days in its range to calculate a daily average. Then multiply each daily average by 30 to calculate the estimated monthly volume. If the three estimates are close, your volume is steady. If the 24-hour count is significantly different, rely on the 7-day and 30-day estimates, which smooth out unusual days.
    
    This example uses hypothetical numbers.
    
    Example: Calculate Monthly Event Volume    
    | Time Range | Event Count | Daily Average | Estimated Monthly Volume |
    | --- | --- | --- | --- |
    | Last 24 hours | 1,200 | 1,200 | 36,000 |
    | Last 7 days | 9,100 | 1,300 | 39,000 |
    | Last 30 days | 41,400 | 1,380 | 41,400 |
    
    In this example, a daily average of 1,380 events equals an estimated 41,400 Okta events per month in Security Mesh.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)
    
    Tip If the estimates differ significantly, use the 30-day estimate. It covers the most days and is the least affected by unusual spikes or quiet periods.

You now have two baseline metrics that describe your expected Okta volume in Security Mesh.

 
| Metric | Source |
| --- | --- |
| Estimated monthly System Log events | Reports > System Log calculation |
| Number of Okta users | Directory > People |

Report the user count separately from the event estimate. Don't add it to the event count. Use these metrics when you plan your Security Mesh rollout, or share them with your Salesforce account executive.