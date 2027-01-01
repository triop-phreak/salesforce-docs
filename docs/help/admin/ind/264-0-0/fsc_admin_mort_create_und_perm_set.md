---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd399d751080f32250d68fbbe74590b217979b41e36da87789cbeaf8d350011f
title: Create and Assign an Underwriter Permission Set for Mortgage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_mort_create_und_perm_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_mort_create_und_perm_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1688aad18a05dde5a2cb62f8909093df464c8be1582bffc0b4889655e89959de
description: Create a permission set to give underwriters access to mortgage and document checklist features. The permissions set also grants access to mortgage and document checklist objects.
products:
  - Financial Services
release: "264"
---
# Create and Assign an Underwriter Permission Set for Mortgage

Create a permission set to give underwriters access to mortgage and document checklist features. The permissions set also grants access to mortgage and document checklist objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. On the Permission Sets Setup page, click **New**.
3. Name the permission set Underwriter, set License to **None**, and then click **Save**.
4. On the Underwriter Permission Set page, under System, click **System Permissions**, and then click **Edit**.
5. Under System, enable User license to access mortgage in Financial Services Cloud and User license to access the Document Checklist features.
6. Click **Save**.
7. On the Underwriter Permission Set page, in the Find Settings box, enter Document Checklist Items, click **Document Checklist Items**, and then click **Edit**.
8. Enable Read, Create, and Edit and then click **Save**.
9. On the Underwriter Permission Set page, in the Find Settings box, enter Loan Applicant Addresses, click **Loan Applicant Addresses**, and then click **Edit**.
10. Enable Read and click **Save**.
11. Repeat steps 9 and 10 for the remaining mortgage objects.
    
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
    - Residential Loan Applications.
12. On the Underwriter Permission Set page, click **Manage Assignments**, and then click **Add Assignments**.
13. Select the users you want to assign the underwriter permission set to and click **Assign**, and then click **Done**.