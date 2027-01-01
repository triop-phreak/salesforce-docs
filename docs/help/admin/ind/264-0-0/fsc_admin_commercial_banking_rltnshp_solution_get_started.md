---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b99570224135ea52cc42e3838de96aa4fecebf034fe0c56145e8444a2bd5297
title: Get Started with Commercial Banking Relationship Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_commercial_banking_rltnshp_solution_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_commercial_banking_rltnshp_solution_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07d4325e012fbfd88107226837c29e4ec1f2f9f15a28db16274a2c29102b1209
description: Before you start using Commercial Banking Relationship Solution, review the prerequisites, product navigation, and considerations.
products:
  - Financial Services
release: "264"
---
# Get Started with Commercial Banking Relationship Solution

Before you start using Commercial Banking Relationship Solution, review the prerequisites, product navigation, and considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Financial Services Cloud</td></tr></tbody></table>

Before installing Commercial Banking Relationship Solution, make sure that your org has these necessary licenses.

- FSCSales
- FSCSalesEUOZ
- FinancialServicesCloudEUOZ
- FinancialServicesCloudExtension
- BusinessClientEngagement
- IndustriesServiceExcellence
- FSCFoundations
- FSCInsurance
- FSCService
- FSCServiceEUOZ
- ActionPlans

1. From Setup, in the Quick Find box, find, and select **Salesforce Go**.
2. Enter Commercial Banking Relationship Solution in the Search field, and select **Commercial Banking Relationship Solution**.
3. Click **Get Started**.
    
    The system automatically runs a pre-install check to verify if your org has the necessary licenses and usage-based entitlements.
4. Click **Install**.
    
    - Note: During installation, you will be prompted with Consent & Disclaimer modals (including an AI Disclaimer and Default Component Conflict Disclaimer). Accept these consents to proceed with the installation.
    - The installation automatically turns on features like Business Relationship Plans, Interaction Summaries, and Interest Tags. It also preconfigures Business Milestones and enables the Timeline org preference.
    - If the installation fails, to view the logs, click **View Logs** on the Commercial Banking Relationship Solution page. If the problem persists, contact Salesforce Customer Support.
5. Post the installation, to deploy sample data for action plans and interest tags, follow these steps.
    1. From Setup, in the Quick Find box, find, and select **Flows**.
    2. Click the **Commercial Banking Bundle: Deploy Action Plan Data** flow.
    3. Click **Activate**, and then click **Run**.
    4. Click the **Commercial Banking Bundle: Deploy Interest Tag Data** flow.
    5. Click **Activate**, and then click **Run**.
        
        Review the [sample data](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_commercial_banking_rltnshp_solution_components.htm&language=en_US) deployed by these flows.
6. To create an account plan by applying the prebuilt Flexcard template, follow these steps.
    1. On the Commercial Banking Relationship Solution Setup page, click **Activate** to apply the prebuilt Flexcard template. You're redirected to the account plan record page.
    2. On the Account Plan record page, go to the Overview tab and select a template from the available Flexcard templates.
    3. Click **Apply** to use the selected template on the Account Plan record page.
7. To view the account record page with details such as client history, interactions, and strategic plans, follow these steps.
    1. From the App Launcher, select **Accounts**.
    2. Click **Apex Logistics** and open the record.