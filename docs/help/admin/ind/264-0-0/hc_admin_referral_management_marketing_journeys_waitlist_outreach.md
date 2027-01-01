---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8baaf393c34e1a05977a83782152403d5904c5a4574e0048fe65c3c3a2666e8f
title: Set Up Marketing Cloud Waitlist Outreach
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_marketing_journeys_waitlist_outreach.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_waitlist_outreach.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e20d91e60793d2e0c63043d6a0c4e427e72b92c92325348733839dda161aeb21
description: To reach waitlisted patients by email and text message, turn on Marketing Cloud waitlist outreach, and configure the waitlist templates.
products:
  - Health
release: "264"
---
# Set Up Marketing Cloud Waitlist Outreach

To reach waitlisted patients by email and text message, turn on Marketing Cloud waitlist outreach, and configure the waitlist templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Lightning Experience</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions
              with the Agentforce for Health and Marketing Cloud add-on licenses.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d28232e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28232e79 ">To edit the waitlist flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28232e79 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28232e79 ">To clone and manage journeys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28232e79 ">Marketing Cloud Journey Builder admin permissions</td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and select **Flows**.
2. Open the Start Waitlist Management flow and then select **Save as New Flow**.
3. In the flow's input variables, set **Use Marketing Cloud Outreach** to true. This variable passes the outreach to the PatientWaitlistOutreach flow after a slot is booked. When left false, the flow continues its built-in email notification path unchanged.
4. Save and activate the flow.
5. In Marketing Cloud Engagement, go to Journey Builder, open the PatientWaitlistOutreach flow template, and then clone it.
6. Configure the **Waitlist Outreach Email** template to meet your business needs.
7. Configure the **Waitlist Outreach SMS** template to meet your business needs.
8. Configure the secure page that patients see when they open the email link or tap the text message link. Set the accept-or-decline options and the link expiration window.
9. Preview the journey with a test patient to verify that both the email and the text message render correctly.
10. Activate the PatientWaitlistOutreach journey.