---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 015decc8a1ce67fe0056080e687d4821d39af72a1fb4a69ccb49851f9e65d108
title: Set Up Agentic Advisor for Wealth
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agentic_advisor_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agentic_advisor_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4777a4cd7d1c7f424d9f865e63b049d80e591361185ac010ba580c73a61d8578
description: Agentic Advisor app for wealth advisors in Financial Services Cloud brings client data, daily priorities, and meeting workflows into a single workspace. From the home page, advisors start each day with a unified dashboard of urgent tasks, client insights, and portfolio alerts. Set up the app through a guided setup experience that activates pages, assigns permissions, and verifies prerequisites.
products:
  - Financial Services
release: "264"
---
# Set Up Agentic Advisor for Wealth

Agentic Advisor app for wealth advisors in Financial Services Cloud brings client data, daily priorities, and meeting workflows into a single workspace. From the home page, advisors start each day with a unified dashboard of urgent tasks, client insights, and portfolio alerts. Set up the app through a guided setup experience that activates pages, assigns permissions, and verifies prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:49.504950495049506%">
          <col style="width:50.495049504950494%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d365445e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">To use Financial Services:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">To set up Meeting Concierge</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">Einstein for Financial Services</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">To set up Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">Prompt Template Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">To run Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">Prompt Template User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">To set up Einstein generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">Einstein for Service Innovations</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">To set up Action Plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">Action Plans</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">To set up Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">Data 360 Org: Data Cloud Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">To set up Referral Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">Referral Management Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">To load, view, edit, and delete context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">Context Service Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">To enable Omnistudio Runtime Settings and Omnistudio Metadata:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d365445e77 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important If your org uses the Financial Services Cloud managed package, some setup steps and available resources differ. See [Set Up Agentic Advisor for Wealth (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_agentic_advisor_setup.htm&release=264.0.0&type=5 "Agentic Advisor app for wealth advisors in Financial Services Cloud brings client data, daily priorities, and meeting workflows into a single workspace. From the home page, advisors start each day with a unified dashboard of urgent tasks, client insights, and portfolio alerts. Set up the app through a guided setup experience that activates pages, assigns permissions, and verifies prerequisites.").

Select the Financial Services Cloud data model for accounts, contacts, and related records to power Agentic Advisor. Changing this preference later can impact other features.

- In Setup, find and select **Financial Services Data Model Preference**.
    - If you use Financial Account Management with standard Salesforce objects, select **Standard Salesforce Objects Data Model**.
    - If you use the FSC Managed package, select **Financial Services Cloud Managed Package Data Model**.

## Set Up Agentic Advisor for Wealth Financial Account Management Standard Objects

If your org uses the Financial Account Management Standard Objects, complete these setup steps.

1. Assign the Financial Services, Prompt Template Manager, Einstein for Service Innovations, Action Plans, Data Cloud Architect, Referral Management Admin, Context Service Admin, and Omnistudio Admin permission sets. See: [Permission Set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&language=en_US&type=5).
2. In Setup, find and select **Agentic Advisor**.
3. Click **Run Preflight Check** to verify if Salesforce is ready to install the Agentic Advisor for Wealth components.
4. [Enable and Configure Person Accounts in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_person_acct.htm&type=5&language=en_US).
5. [Enable Know Your Customer for Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_kyc_enable_kyc.htm&type=5&language=en_US).
6. [Enable Financial Account Management Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_financial_account_management.htm&type=5&language=en_US).
7. [Set Up Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_set_up.htm&type=5&language=en_US)
8. [Set up Group Membership and Households](https://help.salesforce.com/s/articleView?id=ind.group_membership.htm&type=5&language=en_US).
9. [Set up Referral Management](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_setup.htm&language=en_US).
10. Set up FSC Service Excellence.
11. Set Up Data 360.
    1. [Get Started Using Data 360.](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm&language=en_US)
    2. [Plan your Data 360 Strategy.](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm&language=en_US)
    3. [Create Data 360 Users and Assign Permissions.](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&language=en_US)
    4. [Turn On Data 360.](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US)
    5. [Manage Data Cloud Data Access Levels for Salesforce Users.](https://help.salesforce.com/s/articleView?id=data.c360_a_data_access_levels_setting.htm&language=en_US)
    6. [Data 360 Standard Permission Sets.](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&language=en_US)
    7. [Set Up the Salesforce CRM Connector.](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&language=en_US)
    8. [Set Up Salesforce CRM Permissions.](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&type=5&language=en_US)
        
        On the Data Cloud Salesforce Connector permission set, turn on Manage FSC Referral, Plans and Goals User, Financial Custodian Objects, Manage Financial Services Standard Objects, and Group Membership system permissions.
    9. Install FSC Agentic Advisor Data Kit. Click **Go to Data Kit Setup** and then click **Deploy Data Kit**. Enter an Org ID and click **Deploy**.
12. Assign the Agentic Advisor app to users and profiles.
    1. From Setup, find and select **App Manager**.
    2. Assign the Agentic Advisor app to the relevant users and profiles.

## Set Up Agentic Advisor for Wealth (Managed Package)

If your org uses the Financial Services Cloud managed package version 67.0 or later, complete these steps.

1. Assign the Financial Services, Prompt Template Manager, Einstein for Service Innovations, Action Plans, Data Cloud Architect, Referral Management Admin, Context Service Admin, and Omnistudio Admin permission sets. See: [Permission Set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&language=en_US&type=5).
2. In Setup, find and select **Agentic Advisor**.
3. Click **Run Preflight Check** to verify if Salesforce is ready to install the Agentic Advisor for Wealth components.
4. [Enable and Configure Person Accounts in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_person_acct.htm&type=5&language=en_US).
5. [Enable Know Your Customer for Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_kyc_enable_kyc.htm&type=5&language=en_US).
6. [Set Up Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_set_up.htm&type=5&language=en_US)
7. [Set up Referral Management](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_setup.htm&language=en_US).
8. Set Up Data 360.
    1. [Get Started Using Data 360.](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm&language=en_US)
    2. [Plan your Data 360 Strategy.](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm&language=en_US)
    3. [Create Data 360 Users and Assign Permissions.](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&language=en_US)
    4. [Turn On Data 360.](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US)
    5. [Manage Data Cloud Data Access Levels for Salesforce Users.](https://help.salesforce.com/s/articleView?id=data.c360_a_data_access_levels_setting.htm&language=en_US)
    6. [Data 360 Standard Permission Sets.](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&language=en_US)
    7. [Set Up the Salesforce CRM Connector.](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&language=en_US)
    8. [Set Up Salesforce CRM Permissions.](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&type=5&language=en_US)
        
        On the Data Cloud Salesforce Connector permission set, turn on Manage FSC Referral, Plans and Goals User, Financial Custodian Objects, Manage Financial Services Standard Objects, and Group Membership system permissions.
    9. Install FSC Agentic Advisor Package Data Kit. Click **Go to GitHub**.
        
        Complete the steps in the README section to install the FSC Agentic Advisor Package Data Kit.
9. Assign the Agentic Advisor app to users and profiles.
    1. From Setup, find and select **App Manager**.
    2. Assign the Agentic Advisor app to the relevant users and profiles.