---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da6e2a6d23c4f7ea51d071d1a3c255c37aff0afd955ec9a51eacce7f5cb0f417
title: Update a Household from a Record Page (Standard)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_update_household_standard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_update_household_standard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db7c41ce3e10c2e58cb3c87ed6974bb11ea10df7771de2c5be1b9a916271e0d5
description: Learn how to add members, related accounts, contacts, and other households to your household from its record page.
products:
  - Financial Services
release: "264"
---
# Update a Household from a Record Page (Standard)

Learn how to add members, related accounts, contacts, and other households to your household from its record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d30633e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30633e68 ">To update a household from a record page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30633e68 ">Manage Households permission</td>

          </tr>
        </tbody>
      </table>

The Households feature uses these standard objects to represent household members and their relationships.

  
| Household Entities | OBJECT | Relationship Object |
| --- | --- | --- |
| Primary Member | Person Account | Account Contact Relationship |
| Other Members | Person Account | Account Contact Relationship |
| Related Accounts | Account | Account Account Relationship |
| Related Contacts | Contact | Account Contact Relationship |
| Related Households | Account | Account Account Relationship |

1. From App Launcher, search and select **Accounts**.
2. Click a household record to view its details.
3. To view the household details in the Actionable Relationship Center (ARC) graph format, click the relevant tab that is showing the ARC graph.
    
    If you don't see the ARC graph on the record page, ask your Salesforce admin to [add it to the page layout](https://help.salesforce.com/s/articleView?id=ind.fsc_households_customize_record_pages_arc.htm&language=en_US).
4. To add a member to a household, click **+** adjacent to the Members section.
    1. Search for and select the person account to add as a member.
    2. Select the member's role in the household.
        
        For example, Spouse, Child, or Parent.
    3. Select **Included in Group**, and save the changes.
5. To add a related account to a household, click **+** adjacent to the Related Accounts section.
    1. Search for and select the related account.
    2. Select a party role relationship.
        
        For example, if you want to add Adam's Trust as a related account to the Adam's Household, the party role relationship value might be Household-Trust. Make sure that your admin has already created the required party role relationships.
    3. Save the changes.
6. To add a related contact to a household, click **+** adjacent to the Related Contacts section.
    1. Search for and select the related contact.
    2. Select the related contact's role in the household.
        
        For example, lawyer or accountant.
    3. Save the changes.