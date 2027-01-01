---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa74e2a57effdf2236fcfb0c129c50bbc0d21958334f6351b549d3e2a648c897
title: Update Residential Loan Application Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_mort_rla_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_mort_rla_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 730b98b868d663c988fac9ed1b01394a6b159fb6fed996d712781385b96a001f
description: Add loan applicant and loan application objects to the related list section of the Residential Loan Application page layout.
products:
  - Financial Services
release: "264"
---
# Update Residential Loan Application Page Layout

Add loan applicant and loan application objects to the related list section of the Residential Loan Application page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, open **Object Manager**.
2. In the Quick Find box, enter Residential Loan Application, then click **Residential Loan Application**.
3. Click **Page Layouts** and then select the Residential Loan Application layout that your mortgage users see.
4. On the palette, select **Related Lists**.
5. Drag the following objects from the palette to the Related Lists section:
    
    - Loan Applicants
    - Loan Applicant Addresses
    - Loan Applicant Declarations
    - Loan Applicant Employments
    - Loan Applicant Incomes
    - Loan Application Assets
    - Loan Application Financials
    - Loan Application Liabilities
    - Loan Application Properties
    - Loan Application Title Holders
    - Document Checklist Items
6. Click **Save**. If you’re prompted to overwrite user’s related list customizations, click **Yes**.

After you’ve updated the Residential Loan Application Page Layout, add the Document Checklist Item component to Account and Opportunity page layouts.

#### See Also

- [Update Opportunity and Account Page Layouts](https://help.salesforce.com/s/articleView?id=ind.admin_add_dci_to_page_layouts.htm&type=5&language=en_US)