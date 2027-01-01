---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9fdde55551f6bd791189f9ad4fa74c7287272202ebd4f7637463fe38a49a0a4
title: Deploy the Outbound Engagement Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_marketing_journeys_outbound_engagement_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_outbound_engagement_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca770528630c1d0a2c60cba19b8357ae386eff4ef9e7fb16f6dc795cac2ff18f
description: To install the appointment reminder, confirmation, cancellation, and waitlist templates, add and configure the Outbound Engagement component on the Marketing CRM page.
products:
  - Health
release: "264"
---
# Deploy the Outbound Engagement Component

To install the appointment reminder, confirmation, cancellation, and waitlist templates, add and configure the Outbound Engagement component on the Marketing CRM page.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d239097e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239097e79 ">To edit Lightning pages and deploy components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239097e79 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Open the Marketing CRM classic page in the Lightning App Builder.
2. Add the Outbound Engagement component to the page.
3. Configure the Appointment Management component, which covers reminders, confirmations, cancellations, and waitlist outreach. The deployment installs the **Appointment Management Emails And SMS** template.
4. Save and activate the page.
5. Log out and log back in. Caching can hide the newly deployed component until you log in again.