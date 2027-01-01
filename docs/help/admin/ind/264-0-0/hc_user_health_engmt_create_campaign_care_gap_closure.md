---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d2d03844769facbfce824b51ec642261fac6db863daa2eb18461b6187d901ba
title: Create and Manage Outreach Campaign for Care Gap Closure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_user_health_engmt_create_campaign_care_gap_closure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_user_health_engmt_create_campaign_care_gap_closure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6eb9a19e9dad88c5518cb4d3fa3a3d0cbc645e72bfbe712922296a28d664eb8a
description: Use the Care Gap Closure Outreach Template to create a campaign that automatically sends personalized communication to members with one or more open care gaps. When a member receives an email, SMS, or both, they are reminded to complete their outstanding care tasks and close their care gaps.
products:
  - Health
release: "264"
---
# Create and Manage Outreach Campaign for Care Gap Closure

Use the Care Gap Closure Outreach Template to create a campaign that automatically sends personalized communication to members with one or more open care gaps. When a member receives an email, SMS, or both, they are reminded to complete their outstanding care tasks and close their care gaps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Agentforce for Health Cloud, and Data Cloud add-on licenses</td></tr></tbody></table>

Here's a video to help you understand the workflow:

1. From the home page of the Health Engagement app, navigate to the Patient and Member Outreach component, and click **Start**.
    
    The outbound engagement creation window opens.
2. Select Care Gap Closure Outreach Template as the engagement template to base your campaign on.
3. Click **Next**.
4. Enter the details of the campaign such as the campaign name, type, start date, and end date.
5. Select **Specific Segment** as the audience type.
6. Search for and select **Care Gap Closure Segment** as the Data Cloud segment.
7. Click **Done**.

The care gap closure campaign is created based on the Care Gap Closure Outreach Template. The Health Engagement: Close Care Gaps flow sends a detailed email reminding the member to close their open care tasks. This email contains the list of open care tasks and educational resources. If the member doesn't respond after three days, the flow sends an SMS reminder. If the member still doesn't respond, a follow-up task is automatically created for the care coordinator.