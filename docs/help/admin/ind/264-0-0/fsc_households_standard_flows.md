---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e47673f43bd9cd97452a1ab57af9cbb0a1a2ca9d9435a45300dea5c3924383c3
title: Household Management Flows for Standard Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_standard_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_standard_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a317f7740a2316fc9297e7a4ae74fef4fab3b9ec6b0e0b01546cc93f45c60749
description: Refer to this list to see which prebuilt flow maps to each action on standard Actionable Relationship Center (ARC) graphs.
products:
  - Financial Services
release: "264"
---
# Household Management Flows for Standard Data Model

Refer to this list to see which prebuilt flow maps to each action on standard Actionable Relationship Center (ARC) graphs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

The prebuilt ARC graph, Household Management Graph, uses automated flows to guide you step by step when you create, edit, or delete household relationships. You can use these prebuilt flows as-is, or clone and customize them to suit your specific business requirements. The Client Detail page on the Agentic Advisor for Wealth Management app includes the prebuilt ARC graph.

   
| Flow Name | API Name | Description | ARC Graph Node - Action Name |
| --- | --- | --- | --- |
| Add Member to Household | AddMemberToHousehold | Helps the flow user to add a member to a household by selecting an existing account or creating an account. | Members Node - Add Member |
| Edit Household Member Relationship | EditHshldMbrRelationship | Gets the existing household member details and allows the flow user to edit the member's role. | Members Node - Edit Relationship |
| Delete Member Relationship from Household | DeleteMemberRelaFromHshld | Deletes the member relationship record associated with a household member. | Members Node - Delete Relationship |
| Add Related Contact to Household | AddRelatedContactToHshld | Allows the flow user to link an existing contact or create a contact to add to the household. | Related Contacts - Add Related Contact |
| Edit Related Contact Relationship in Household | EditRelaContactRelInHshld | Gets the account contact relationship record associated with a related contact of a household, and allows the flow user to edit the related contact’s role. | Related Contacts - Edit Relationship |
| Delete Related Contact Relationship from Household | DelRelaCtctRelaFromHshld | Gets the account contact relationship record associated with a related contact of a household, and deletes the account contact relationship record. | Related Contacts - Delete Relationship |
| Add Related Account to Household | AddRelatedAcctToHousehold | Allows the flow user to link an existing account or create a new one to add to the household. | Related Accounts - Add Related Account |
| Edit Related Account Relationship in Household | EditRelaAcctRelaInHshld | Gets the account account relationship record associated with a related account of a household, and allows the flow user to edit the related account’s role. | Related Accounts - Edit Relationship |
| Delete Related Account Relationship from Household | DelRelaAcctRelaFromHshld | Gets the account account relationship record associated with a related account of a household, and deletes the account account relationship record. | Related Accounts - Delete Relationship |