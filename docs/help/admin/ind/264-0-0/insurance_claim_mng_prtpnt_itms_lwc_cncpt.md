---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f060d941ab05548f2e4e1e86a6d3f61e7444045fa27446ec87fb82dd26a5a96
title: Manage Claim Participants and Claim Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_mng_prtpnt_itms_lwc_cncpt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_mng_prtpnt_itms_lwc_cncpt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d03d9629ac9fccca908b3e7790fd0f9724227a070f8a025ba9ccade65ba68aa
description: The Claim Participant Lightning web component (LWC) offers a detailed, hierarchical view of claim participants and their associated items. Add, edit, view, or delete Claim Participants and Claim Items of type Damage or Injury. Configure dynamic and extended attributes for each Claim Item. View the complete attribute details for each Claim Item in the side panel to gain a thorough understanding of the specifics of each claim.
products:
  - Insurance
release: "264"
---
# Manage Claim Participants and Claim Items

The Claim Participant Lightning web component (LWC) offers a detailed, hierarchical view of claim participants and their associated items. Add, edit, view, or delete Claim Participants and Claim Items of type Damage or Injury. Configure dynamic and extended attributes for each Claim Item. View the complete attribute details for each Claim Item in the side panel to gain a thorough understanding of the specifics of each claim.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

- **[Add the Participants Component to the Claim Record Details Page](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_add_prtpnt_cmpnt_claim_page.htm&release=264.0.0&type=5)**  
    Use Lightning App Builder to add the Claim Participants Lightning web component to the claim record details page.
- **[Manage Claim Participants](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_mng_clm_prtpnts_adjstr.htm&release=264.0.0&type=5)**  
    Use the Participants tab on the Claim record details page to manage claim participants. You can add, edit, or delete participants as needed. As a claim adjuster, you can link a participant to a specific account or contact and link the participant to the relevant insurance policy. When adding a participant, you can assign one or more roles and indicate if the participant was injured. While the Claim Instance Identifier is auto-generated, you have the option to override its value when adding a claim participant.
- **[Manage Claim Items](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_mng_clm_prtpnt_itms_adjstr.htm&release=264.0.0&type=5)**  
    Claim adjusters can manage claim items by adding, editing, and deleting them under a specific participant. To add a claim item, provide the basic details, and then configure its attributes. The system can automatically fill in the attributes for a claim item by referencing a related object, such as an insured asset.
- **[View Participants Details on the Claim Record Page](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_view_prtpnt_details_clm_rcrd_page.htm&release=264.0.0&type=5)**  
    As a claims adjuster, you have access to view essential information about claim participants and its associated items and can complete tasks related to them.
- **[Organize Participants List View on the Claim Record Page](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_orgnz_prtpnts_list_view.htm&release=264.0.0&type=5)**  
    Use sort, search, filter, and freeze capabilities to look at the claim participant records and analyse the details that are most relevant to you. However, these capabilities don’t apply to the claim items associated with the claim participant records.