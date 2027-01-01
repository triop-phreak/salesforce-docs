---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f908c1ca7fdcd3e1b0149aedb57d49f6d106e877197d3ebefd867b63d055741e
title: Create and Assign a Loan Officer Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_mort_create_lo_perm_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_mort_create_lo_perm_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fa18ec7ea71a5f88fc66c53a35d57ab56a8df5fddcd3d1e6f1f3ea44f5057d8
description: Create a permission set to give loan officers access to mortgage and document checklist features. The permissions set also grants access to mortgage and document checklist objects and other system permissions.
products:
  - Financial Services
release: "264"
---
# Create and Assign a Loan Officer Permission Set

Create a permission set to give loan officers access to mortgage and document checklist features. The permissions set also grants access to mortgage and document checklist objects and other system permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. On the Permission Sets Setup page, click **New**.
3. Name the permission set Loan Officer, set License to **None**, and then click **Save**.
4. On the Loan Officer Permission Set page, under Apps, click **App Permissions**, and click **Edit**.
5. Under Call Center, enable **Manage Customer Users**, and save.
6. In the drop-down list to the right of App Permissions, select **System Permissions** and then click **Edit**.
7. Under System, enable Run Flows, User license to access mortgage in Financial Services Cloud, and User license to access the Document Checklist features.
8. In the drop-down list to the right of System Permissions, select **Object Settings**.
9. In the Find Settings box, enter Document Checklist Items, click **Document Checklist Items**, and then click **Edit**.
10. Enable Read, Create, Edit, and Delete and click **Save**.
11. Repeat steps 11 and 12 for the remaining mortgage objects.
    
    - Loan Applicant Addresses
    - Loan Applicant Assets
    - Loan Applicant Declarations
    - Loan Applicant Employments
    - Loan Applicant Incomes
    - Loan Applicant Liabilities
    - Loan Applicants
    - Loan Application Assets
    - Loan Application Financials
    - Loan Application Liabilities
    - Loan Application Properties
    - Loan Application Title Holders
    - Residential Loan Applications
12. On the Loan Officer Permission Set page, click **Manage Assignments**, and then click **Add Assignments**.
13. Select the users you want to assign the loan officer permission set to and click **Assign**, and then click **Done**.