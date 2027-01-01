---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63e5851c836379266a002b2a1c04f0a2518593d93405f23f057a9d1a04f2a93b
title: Configure Patient and Provider Outreach Email and SMS Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_configure_patient_provider_outreach_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_configure_patient_provider_outreach_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13ea053dea88dd9b3e887e59633abb7c0269d707a19fd7b4609d660a97622286
description: Use Outreach to create and launch a referral management campaign directly from a homepage.
products:
  - Health
release: "264"
---
# Configure Patient and Provider Outreach Email and SMS Templates

Use Outreach to create and launch a referral management campaign directly from a homepage.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and
              Marketing Cloud Next <strong>Growth</strong> or <strong>Advanced</strong> Edition </td>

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d137981e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137981e82 ">To create and manage a campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137981e82 ">
              <p>Marketing Cloud Manager permission set</p>
              <p>OR</p>
              <p>Referral Marketing permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Loyalty Management permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137981e82 ">To activate a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137981e82 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. Add the Outbound Engagement component.
    1. Edit any home page.
    2. From the list of available components, select **Outbound Engagement** and place it on the home page
    3. In the configuration panel, select the Referral Management Outreach Template in the Outbound Engagement Template field.
    4. Save your work and then return to the home page.
    5. Click **Start** on the Outbound Engagement component and then enter the required details in the form.
        
        A campaign is automatically generated with all related content and flows organized in a single, unified view.
    6. Review the generated email and SMS content. If needed, update the content to meet your business needs.
    7. Publish the content.
2. [Create a subscription](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_comm_sub_create.htm&language=en_US) for emails and a subscription for SMS.
3. Update the Select Communication Subscription fields on the send actions in the Referral Outreach Patient and Referral Outreach Provider with the appropriate subscription.
4. Activate the Referral Outreach Patient and Referral Outreach Provider flows.