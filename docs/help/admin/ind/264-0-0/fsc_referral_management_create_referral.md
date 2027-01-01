---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8bdc5981dbe1d7c484df343bbe799914434c9123e606c865470b3314f3bb49a
title: Create Referrals for Financial Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_create_referral.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_referral.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92f34f60294ba9b9ab558025c8b954fb25f77e133146fc0382d7054c7c2bb771
description: Create a referral to connect a client's financial need with the right specialist. You can create a referral from a list view, a record page, or the Post-Meeting Follow-Up tab in a meeting playbook to capture client needs immediately after a meeting.
products:
  - Financial Services
release: "264"
---
# Create Referrals for Financial Services

Create a referral to connect a client's financial need with the right specialist. You can create a referral from a list view, a record page, or the Post-Meeting Follow-Up tab in a meeting playbook to capture client needs immediately after a meeting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d149097e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149097e40 ">To create a referral: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149097e40 ">
              <p>Referral Management User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC
                Foundation OR FSC Service OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create Referrals from a List View Page

To capture a client's financial need and route it to the right specialist, create a referral from a referral list view, an account record page, or the Create Referral tab in the Agentic Advisor app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- Make sure that [Meeting Concierge is set up in your org](https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_overview.htm&language=en_US).
- Make sure that your org admin has created and activated a referral intake configuration, and a set of referral assignment rules.

1. To create a referral from the Referrals list view page, follow these steps.
    1. From the App Launcher, find and select **Referrals**.
    2. Click **New**.
    3. Enter the details and save the changes.
2. To create a referral from an account record page, follow these steps.
    1. From the App Launcher, find and select **Accounts**.
    2. Click the quick action, **Create Referral**.
    3. Enter the details and save the changes.
3. To create a referral from the Agentic Advisor app, follow these steps.
    1. From the App Launcher, find and select **Agentic Advisor**.
    2. Click the **Create Referral** tab.
    3. Enter the details and save the changes.

## Create Referral from the Meeting Playbook

Create a referral directly from a meeting playbook immediately after a client meeting, while the interaction details are still fresh.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

Make sure that your org admin has [created and activated a referral intake configuration](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_intake_configuration.htm&language=en_US), and a set of referral assignment rules.

1. From App Launcher, click **Meeting Playbooks**.
2. Click a meeting playbook.
3. Click the **Post Meeting** tab.
4. From the Agentforce Actions section, click **Create Referral**.
    
    Make sure that you have already generated, reviewed, and saved your meeting follow-up details.
5. Review the referral creation suggestions, and then click **Create Referral**.