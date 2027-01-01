---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4787a1102ef427b3a65e4f7a099567d0d5202b978fd97d297ff071de7c8c835
title: Create a Community User Profile for Borrowers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_mort_create_borrower_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_mort_create_borrower_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4bb1272aa583bbef0a906f5e363883112e23279b5d039c85912a1b75077d004
description: Create a customer community profile with access to mortgage objects and document checklist items.
products:
  - Financial Services
release: "264"
---
# Create a Community User Profile for Borrowers

Create a customer community profile with access to mortgage objects and document checklist items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Ensure that communities are enabled for your organization.

1. From Setup, in the Quick Find box, enter Profiles, then select **Profiles**.
2. On the Profiles page, click **Clone** next to the Customer Community Login User, the Customer Community Plus Login User, the Customer Community Plus User, or the Customer Community User profile.
3. On the Clone Profile page, enter Borrower for the cloned profile name and save.
4. On the Borrower Profile page, click **Edit**.
5. Under General User Permissions, enable Run Flows.
6. Under Standard Object Permissions, enable read access for Document Checklist Item.
7. Under Standard Object Permissions, enable read, create, edit, and delete access for Loan Applicants, Loan Applicant Addresses, Loan Applicant Assets, Loan Applicant Declarations, Loan Applicant Employments, Loan Applicant Incomes, Loan Applicant Liabilities, Loan Application Assets, Loan Application Financials, Loan Application Liabilities, Loan Application Properties, Loan Application Title Holders, and Residential Loan Applications.
8. Click **Save**.