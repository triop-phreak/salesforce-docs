---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38dbcd71cd762fea2b8ae80c9a7de0b6c50f6fd83ca7ad899267e4034ab38d0b
title: Configure Clause Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_clause_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_clause_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdd390fcc8a97f17bd075be4807489cec00c6f19abd0a63e6592ba07ddc8c2dc
description: When creating a clause set, to categorize your clauses, select the category for the clause set. In Setup, the system admin defines the clause categories for clauses.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure Clause Category

When creating a clause set, to categorize your clauses, select the category for the clause set. In Setup, the system admin defines the clause categories for clauses.

The Document Clause Library is a central repository of preapproved and prebuilt standardized template clauses that you can use to build legal documents such as contracts. For information on Clause Library, see [Document Clause Library](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause_library.htm&release=264.0.0&type=5 "The Document Clause Library is a central repository of preapproved and prebuilt standardized template clauses that you can use to build contracts and other legal documents. Having all legal language in a single repository expedites document creation and enables the sales team to send out contracts without contacting the legal team for every deal.").

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:40%"> <col style="width:60%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">USER PERMISSIONS NEEDED</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To configure clause category:</td><td class="slds-cell-wrap" style="vertical-align:top;">ClauseDesignerUser</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter clause, and then select **Clause Category Configuration**.
2. Click **New Clause Category Configuration**.
3. Provide these details:
    
    - **Category Name**: Enter a name for the clause category.
    - **Developer Name**: The name is autopopulated after you enter the category name.
    - **Usage Type**: Select **Contract Clause Category** for Salesforce Contracts.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
        
        Note The Disclosure Category applies only to NetZero Cloud. For more information, see [Set Up Disclosure Metadata](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_set_up_disclosure_metadata.htm&type=5&language=en_US).
4. Save your changes.

- **[Define Sharing Settings for Clause Sets and Clauses](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_define_sharing_settings_for_clause_sets_and_clauses.htm&release=264.0.0&type=5)**  
    Configure sharing settings to control user access to document clauses and clause sets at the object, field, and record levels.