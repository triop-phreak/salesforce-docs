---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ae7362d27ef1a72ebcfb8101767857bfe2d75a197001c89e9a53e516e9821a6
title: Household Management Flows for Managed Package Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_managed_package_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_managed_package_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6ea7535441bd40adf074f7476e87ae72441e357c7d30001c33dffa147b416f7
description: Refer to this list to see which prebuilt flow maps to each action on the prebuilt Actionable Relationship Center (ARC) graph in an org with managed package.
products:
  - Financial Services
release: "264"
---
# Household Management Flows for Managed Package Data Model

Refer to this list to see which prebuilt flow maps to each action on the prebuilt Actionable Relationship Center (ARC) graph in an org with managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

The prebuilt ARC Graph, Household Management Graph for Managed Package, uses automated flows to guide you step by step when you create, edit, or delete household relationships. You can use these prebuilt flows as-is, or customize them to suit your specific business requirements.

   
| Flow Name | API Name | Description | ARC Graph Node - Action Name |
| --- | --- | --- | --- |
| Add Member to Household (Managed Package) | AddMemberToHshldInMngPkg | Adds a member to a household by selecting an existing account or creating an account in an org with managed package. | Members Node - Add Member |
| Edit Household Member Relationship (Managed Package) | EditHouseholdMbrRelaMngPkg | Gets the existing household member details and allows the flow user to edit the member's role in an org with managed package. | Members Node - Edit Relationship |
| Remove Member Relationship from Household (Managed Package) | RemoveMbrRelaFromHshldMngPkg | Deactivates the account contact relationship record associated with a household member in an org with managed package. | Members Node - Remove Member |
| Delete Member Relationship from Household (Managed Package) | DeleteMbrRelaFromHshldMngPkg | Deletes the account contact relationship record associated with a household member in an org with managed package. | Members Node - Delete Relationship |
| Add Member Account to Household (Managed Package) | AddMbrAcctToHshldInMngPkg | Allows the flow user to link an existing account or create a new one to add to the household as a member in an org with managed package. | Members - Member Accounts - Add Member Account |
| Edit Household Member Relationship (Managed Package) | EditHouseholdMbrRelaMngPkg | Gets the existing household member details and allows the flow user to edit the member's role in an org with managed package. | Members - Member Accounts - Edit Relationship |
| Delete Member Account Relationship from Household (Managed Package) | DelMbrAcctRelaFrHshldMngPkg | Deletes the account contact relationship record associated with a household member in an org with managed package. | Members - Member Accounts - Delete Relationship |
| Add Related Contact to Household (Managed Package) | AddRelaCtctToHshldInMngPkg | Allows the flow user to link an existing contact or create a contact to add to the household in an org with managed package. | Members - Related Contacts - Add Related Contact |
| Edit Related Contact Relationship in Household (Managed Package) | EditRelaCtctRelaInHshldMngPkg | Gets the existing related contact details of the household, and allows the flow user to edit the related contact’s role in an org with managed package. | Members - Related Contacts - Edit Relationship |
| Delete Related Contact Relationship from Household (Managed Package) | DelRelaCtctRelaHshldMngPkg | Deletes the account contact relationship record associated with a related contact of a household in an org with managed package. | Members - Related Contacts - Delete Relationship |
| Add Related Group to Household (Managed Package) | AddRelaGrpToHshldInMngPkg | Adds a related group to a household by selecting an existing account or creating a new one in an org with managed package. | Related Groups - Add Related Group |
| Edit Related Group Relationship in Household (Managed Package) | EditRelaGrpRelaInHshldMngPkg | Gets the existing related group details of the household, and allows the flow user to edit the related group’s role in an org with managed package. | Related Groups - Edit Relationship |
| Delete Related Group Relationship from Household (Managed Package) | DelRelaGrpRelaFrHshldMngPkg | Deletes the account account relationship associated with a related group of the household in an org with managed package. | Related Groups - Delete Relationship |
| Add Related Account to Household (Managed Package) | AddRelaAccountToHshldMngPkg | Adds a related account to a household by selecting an existing account or creating a new one in an org with managed package. | Related Accounts - Add Related Account |
| Edit Related Account Relationship in Household (Managed Package) | EditRelaAcctRelaInHshldMngPkg | Gets the existing related account details of the household, and allows the flow user to edit the related account’s role in an org with managed package. | Related Accounts - Edit Relationship |
| Delete Related Account Relationship from Household (Managed Package) | DelRelaAcctRelaFrHshldMngPkg | Deletes the account account relationship associated with a related account of the household in an org with managed package. | Related Accounts - Delete Relationship |