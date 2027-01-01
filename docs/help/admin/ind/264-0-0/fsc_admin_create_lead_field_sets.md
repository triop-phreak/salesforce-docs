---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3084ba93b4e068d366fb1b4c0e31210badf0002d3e5164755b649a9686968b4b
title: Create Lead Field Sets for Retail Banking (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_lead_field_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_lead_field_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33836271e2c19d8dc859823850ee0843ca350be28ea0b3574499c2109b11668e
description: Create custom field sets to include lead information on the global referral form and the client profile’s Referrals tab.
products:
  - Financial Services
release: "264"
---
# Create Lead Field Sets for Retail Banking (Managed Package)

Create custom field sets to include lead information on the global referral form and the client profile’s Referrals tab.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From the object management settings for leads, go to Field Sets, and then click **New**.
2. Enter LBL.Label\_Field\_Set\_Referral\_Form as the **Field Set Label**.
3. Enter FSC\_Referral\_Form as the **Field Set Name**.
4. Enter Used in global referral form in the **Where is this used?** field.
5. Save your changes.
6. Drag these fields from the palette, and then drop them in the **In the Field Set** container: First Name (Name: FirstName), Last Name (Name: LastName), Expressed Interest (Name: ExpressedInterest), Company (Name: Company), Phone (Name: Phone), Email (Name: Email), Street (Name: Street), City (Name: City), State (Name: State), and Postal Code (Name: Postal Code).
7. Save your changes.

- Repeat steps 1–7 to create this field set:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Field Set Label</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Where is this used?</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">LBL.Label_Field_Set_Referrals_Made</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Referrals_Made_Community</td><td class="slds-cell-wrap" style="vertical-align:top;">Client profile's Referrals tab</td></tr></tbody></table>
    
    With these fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Label</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Name</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Name</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Expressed Interest</td><td class="slds-cell-wrap" style="vertical-align:top;">ExpressedInterest</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Created Date</td><td class="slds-cell-wrap" style="vertical-align:top;">CreatedDate</td></tr></tbody></table>
- Repeat steps 1–7 to create this field set:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Field Set Label</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Where is this used?</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">LBL.Label_Field_Set_Referrals_Made</td><td class="slds-cell-wrap" style="vertical-align:top;">FSC_Referrals_Made</td><td class="slds-cell-wrap" style="vertical-align:top;">Client profile's Referrals tab</td></tr></tbody></table>
    
    With these fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Related Object</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Label</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Name</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lead</td><td class="slds-cell-wrap" style="vertical-align:top;">Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Name</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lead</td><td class="slds-cell-wrap" style="vertical-align:top;">Expressed Interest</td><td class="slds-cell-wrap" style="vertical-align:top;">ExpressedInterest</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lead</td><td class="slds-cell-wrap" style="vertical-align:top;">Lead Status</td><td class="slds-cell-wrap" style="vertical-align:top;">Status</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Converted Opportunity ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Opportunity Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Name</td></tr></tbody></table>