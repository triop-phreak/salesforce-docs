---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bdd9540da398f67c56cedd828274ece6fcec720a9df267fd4c09f7b1cf9bc02
title: Enable Financial Advisor Profile Permissions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_enable_advisor_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_advisor_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b41f8c7bc32eff2c07bf3bd33b02029715c686058dba5bc109d60f019e6848cf
description: Enable the permissions and field-level security setting for the Financial Advisor profile.
products:
  - Financial Services
release: "264"
---
# Enable Financial Advisor Profile Permissions (Managed Package)

Enable the permissions and field-level security setting for the Financial Advisor profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click **Edit** next to Financial Advisor.
    
    If the Enhanced Profile User Interface setting is enabled in your org, click **Financial Advisor** to open it. Then, click individual settings to open and edit them.
3. Make these changes:
    
    - Under Custom App Settings:
        - Set Wealth Management as the default app.
    - Under Tab Settings -> Custom Tab Settings:
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note You can change the default tab settings according to your requirements.
        
        - Education: Default Off
        - Employment: Default Off
        - Financial holdings: Default Off
        - Identification documents: Default Off
        - Securities: Default Off
    - Under Administrative Permissions:
        - Enable View Dashboards in Public Folders
        - Enable View Reports in Public Folders
    - Under General User Permissions:
        - Enable: Manage Leads
        - Enable: Report Builder
        - Enable: Transfer Leads
        - Enable: View My Team's Dashboards
4. Save your changes.
5. Under Field-Level Security, click **View** next to Task.
6. Click **Edit** and select the Read Access checkbox for the Type field.
7. Save your changes, and then click **Back to Profile**.
8. Under Record Type Settings, verify the following:
    
    - The Contacts record type defaults to Individuals.
    - The Events record type includes Advisor Event and defaults to Advisor Event.
    - The Leads record type includes Referral and defaults to Referral.
    - The Billing Statements record type includes Credit and Debit and defaults to Credit.
    - The Financial Accounts record type includes Auto Loan, Checking Account, Credit Card, HELOC, Loan Account, Mortgage, Savings Account, and General Account, and defaults to Checking Account.
    - The Opportunities record type defaults to General.
    - The Tasks record type includes Advisor Task and defaults to Advisor Task.