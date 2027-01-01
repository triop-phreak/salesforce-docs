---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c5c497611066e6134fa6f0c37d4e7770ac4029c7ed20397f75ff4c3c16b6beb
title: Prerequisites for Agentic Advisor on Microsoft Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agentic_advisor_teams_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agentic_advisor_teams_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5544c5f3b60acb5e126c2aaf4d405ebe0cd0bb2b772352594d7f7f26e44cae27
description: Before you connect Salesforce and Microsoft Teams, complete the baseline Salesforce setup, and then set up each Agentic Advisor component that you want advisors to use in Microsoft Teams.
products:
  - Financial Services
release: "264"
---
# Prerequisites for Agentic Advisor on Microsoft Teams

Before you connect Salesforce and Microsoft Teams, complete the baseline Salesforce setup, and then set up each Agentic Advisor component that you want advisors to use in Microsoft Teams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d146069e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">To use Financial Services:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">
              <p>Financial Services Cloud Extension</p>
              <p>OR</p>
              <p>FSC Foundation</p>
              <p>OR</p>
              <p>FSC Sales</p>
              <p>OR</p>
              <p style="margin-bottom:0;">FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">To set up Meeting Concierge</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">Einstein for Financial Services</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">To set up Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">Prompt Template Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">To run Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">Prompt Template User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">To set up Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">Data 360 Org: Data Cloud Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">To set up Action Plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">Action Plans</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146069e76 ">Agent Platform Builder permission set</td>

          </tr>
        </tbody>
      </table>

Advisors get the same Agentic Advisor experience in Microsoft Teams as in Salesforce, so each component has to work in Salesforce first. Set up only the components you plan to enable in Microsoft Teams.

Select the Financial Services Cloud data model for accounts, contacts, and related records to power Agentic Advisor. Changing this preference later can impact other features.

- In Setup, find and select **Financial Services Data Model Preference**.
    - If you use Financial Account Management with standard Salesforce objects, select **Standard Salesforce Objects Data Model**.
    - If you use the FSC Managed package, select **Financial Services Cloud Managed Package Data Model**.

1. To get the required access, assign the Financial Services, Prompt Template Manager, Prompt Template User, Einstein for Financial Services, Action Plans, Data Cloud Architect, and Agent Platform Builder permission sets. See [Permission Set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&language=en_US).
2. To verify if your Salesforce org is ready to install the Agentic Advisor for Wealth components, run the preflight check.
    
    1. In Setup, find and select **Agentic Advisor**.
    2. Click **Run Preflight Check**.
    
    If the preflight check fails, resolve the items that the preflight check lists, and then re-run the preflight check.
3. To represent individual clients, [enable and configure person accounts in](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_person_acct.htm&language=en_US) Financial Services Cloud. Agentic Advisor components show client information on these records.
4. If your org uses the Financial Account Management Standard Objects, [enable the Financial Account Management Standard Objects setting](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_financial_account_management.htm&language=en_US).
5. To let Household Snapshot in the Clients tab show primary member details for each household, [set up Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_set_up.htm&language=en_US).
6. To install the Agentic Advisor components for your data model, complete the step that applies to your org.
    1. If your org uses the Financial Account Management Standard Objects, install FSC Agentic Advisor Data Kit. Click **Go to Data Kit Setup** and then click **Deploy Data Kit**. Enter an Org ID and click **Deploy**.
    2. If your org uses the Financial Services Cloud managed package version 67.0 or later, install the FSC Agentic Advisor Package Data Kit from GitHub. Click **Go to GitHub** and complete the steps in the README section to install the FSC Agentic Advisor Package Data Kit.
7. To set up the Agentic Advisor Home tab, set up Run My Day in Salesforce. For the detailed steps, see [Set Up Run My Day](https://help.salesforce.com/s/articleView?id=ind.fsc_runmyday_setup.htm&language=en_US).
    1. To create the insights advisors see, on the Agentic Advisor setup page, next to Run My Day, click **Go to Setup**. Create at least one Run My Day definition.
    2. To show Run My Day on the home page, add the Run My Day component. Next to Run My Day Components, click **Go to Lightning App Builder**. Make sure you activate the page so advisors see the same experience in Salesforce.
8. To set up the Meetings tab, set up Meeting Concierge in Salesforce. For the detailed steps, see [Set Up Meeting Concierge](https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_setup.htm&language=en_US).
    
    To let advisors update households from Microsoft Teams after a meeting, make sure your meeting playbook includes the Update Household action. The Annual Review template includes this action. If you build a playbook from scratch, link the Get Household Updates from Meeting Text flow in the Agentforce Actions card of the Post-Meeting Follow-Up tab. See [Create or Configure a Meeting Playbook Definition to Include Update Household Action](https://help.salesforce.com/s/articleView?id=ind.fsc_households_update_meeting_center_setup.htm&language=en_US).
9. To let advisors see household members and relationships, [set up Households in Financial Services](https://help.salesforce.com/s/articleView?id=ind.fsc_households_setup.htm&language=en_US). Configure the roles and relationships that advisors use to describe a household, and then create the household configuration. For the detailed steps, see [Create a Household Configuration](https://help.salesforce.com/s/articleView?id=ind.fsc_households_create_configuration.htm&language=en_US).
    1. On the Agentic Advisor setup page, in the Client Details section, next to Households, click **Go to Setup**.
    2. Complete the Households setup, and then click **Save & Sync**.
10. To let advisors set a household's primary member, give them access to the primary member fields. See [Set Field-Level Security for Primary Member Fields](https://help.salesforce.com/s/articleView?id=ind.fsc_households_set_fls.htm&language=en_US).
11. To choose what Household Snapshot shows, create a Household Snapshot configuration. For the detailed steps, see [Set Up and Configure Household Snapshot](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_client_details_household_snapshot_setup.htm&language=en_US).
    1. On the Agentic Advisor setup page, in the Client Details section, next to Household Snapshot, click **Go to Setup**.
12. To choose what the AI summary shows, create a Client Pulse configuration. For the detailed steps, see [Set Up and Configure Client Pulse](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_client_details_client_pulse_setup.htm&language=en_US).
    1. On the Agentic Advisor setup page, in the Client Details section, next to Client Pulse, click **Go to Setup**.
13. To give advisors the same experience in Salesforce, activate the Household record page for your data model.
    1. On the Agentic Advisor setup page, in the Client Details section, next to Household Flexipage, click **Activate**. Assign the page to the same account record type that you chose in Households.
14. To give advisors the same experience for individual clients, activate the Person Account record page for your data model.
    1. On the Agentic Advisor setup page, in the Client Details section, next to Person Account Flexipage, click **Activate**.
15. To give advisors access to Agentic Advisor, assign the Agentic Advisor app to users and profiles.
    1. From Setup, find and select **App Manager**.
    2. Assign the Agentic Advisor app to the relevant users and profiles.

#### See Also

- [Run My Day for Agentic Advisor](https://help.salesforce.com/s/articleView?id=ind.fsc_agentic_advisor_run_my_day.htm&release=264.0.0&type=5 "Run My Day gives wealth advisors a prioritized home page that surfaces daily meetings, client alerts, and AI-powered actions so they can respond to client needs without leaving the page.")
- [Meeting Concierge for Agentic Advisor](https://help.salesforce.com/s/articleView?id=ind.fsc_agentic_advisor_meeting_concierge.htm&release=264.0.0&type=5 "Meeting Concierge brings the full advisor-client meeting lifecycle into a single interface, from preparation through post-meeting follow-up. Meeting Concierge eliminates the need for financial advisors to switch between calendars, note-taking tools, and custodian systems to prepare for, run, and follow up on client meetings. Powered by Agentforce, Meeting Concierge provides AI-generated prep summaries, live transcripts, and automated follow-up drafts — giving advisors more time to spend with clients.")
- [Client Detail for Agentic Advisor](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_agentic_advisor_client_detail.htm&release=264.0.0&type=5 "Client Detail gives wealth advisors a complete, real-time view of a client and their household on a single record page in Agentic Advisor. Before a meeting or during a call, advisors can see contact details, an AI-generated financial summary, and time-sensitive portfolio changes and life events with recommended actions. Everything is available from the account record, so advisors can stay focused on the client.")
- [Households for Agentic Advisor](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_agentic_advisor_households_overview.htm&release=264.0.0&type=5 "Discover how Households simplifies the way wealth advisors create and manage client household relationships, replacing multi-step manual setup with a configuration-driven experience that keeps family data organized and accessible.")