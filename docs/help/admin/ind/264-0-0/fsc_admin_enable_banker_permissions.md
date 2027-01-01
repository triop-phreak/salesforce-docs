---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83cd114d2d22deee55878154c2c8b12287a579fcd3bca1e4fa57ef8adabe5eeb
title: Enable Personal Banker Profile Permissions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_enable_banker_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_banker_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49e04dc84768ecf6856d8cd22506deb951cc258353571716a391a3e0ca3a3134
description: Enable the permissions and field-level security setting for the Personal Banker profile.
products:
  - Financial Services
release: "264"
---
# Enable Personal Banker Profile Permissions (Managed Package)

Enable the permissions and field-level security setting for the Personal Banker profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From **Setup**, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select the **Personal Banker** profile, click **Edit**, and update the following:
    
    - Under Custom App Settings:
        - Enable the Retail Banking Console app and set it as the default.
    - Under Tab Settings, Custom Tab Settings:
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
3. Save your changes.
4. Under Field-Level Security, select **View next to Task**. Edit the task and enable read access for the Type field. Save your changes and go back to the profile.
5. Under Record Type Settings, verify the following:
    
    - Contact defaults to Individuals.
    - Events includes Advisor Event and defaults to Advisor Event.
    - Leads includes Referral and defaults to Referral.
    - Billing Statements includes Credit and Debit and defaults to Credit.
    - Financial Account Types include Auto Loan, Checking Account, Credit Card, HELOC, Loan Account, Mortgage, Savings Account, and General Account, and defaults to Checking Account.
    - Opportunities defaults to General.
    - Tasks includes Advisor Task and defaults to Advisor Task.