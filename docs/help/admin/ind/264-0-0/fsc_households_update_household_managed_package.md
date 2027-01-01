---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d76176e2b37da22a0fc6c880150738cafba5e579be88b55a854e5b9c9ff0871a
title: Update a Household from a Record Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_update_household_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_update_household_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da9b307ebbe920e99ae126ae31c8242c007c9d76db740cdc8ee7b8c99f4f805c
description: Learn how to add members, related accounts, contacts, and other households to your household from its record page.
products:
  - Financial Services
release: "264"
---
# Update a Household from a Record Page (Managed Package)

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d199977e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199977e68 ">To update a household from a record page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199977e68 ">Manage Households permission</td>

          </tr>
        </tbody>
      </table>

The Households feature uses these managed package objects to represent household members and their relationships.

  
| Household Entities | OBJECT | Relationship Object |
| --- | --- | --- |
| Primary Member | Person Account | Account Contact Relationship |
| Other Members | Person Account | Account Contact Relationship |
| Related Accounts | Account | Account Account Relationship |
| Related Groups | Account | Account Account Relationship |
| Related Contacts Linked to Members | Contact | Contact Contact Relationship |
| Member Accounts Related to Members | Account | Account Contact Relationship |

1. From App Launcher, search and select **Accounts**.
2. Click a household record to view its details.
3. To view the household details in the Actionable Relationship Center (ARC) graph format, click the relevant tab that is showing the ARC graph.
    
    If you don't see the ARC graph on the record page, ask your Salesforce admin to [add it to the page layout](https://help.salesforce.com/s/articleView?id=ind.fsc_households_customize_record_pages_arc.htm&language=en_US).
4. To add a member to a household, click **+** adjacent to the Members section.
    1. In the Contact field, search for and select the person account to add as a member.
    2. Select the member's role in the household.
        
        For example, Spouse, Child, or Parent.
    3. Save the changes.
5. To add a related contact to a member, follow these steps:
    1. Click the Members card to view the Related Contacts option.
    2. To add a related contact to a member, click **+** adjacent to the Related Contacts section.
    3. Search and select the related contact.
    4. Search and select the related contact's role.
    5. Save the changes.
6. To add a member account related to a member, follow these steps:
    1. Click the Members card to view the Member Accounts option.
    2. To add a member account, click **+** adjacent to the Member Accounts section.
    3. Search and select an account.
    4. Select a role in the Available list, and move it to the Chosen list.
    5. Save the changes.
7. To add a related group to a household, click **+** adjacent to the Related Groups section.
    1. Search and select a related account.
    2. Search and select the related account's role.
    3. Specify the association type.
    4. Save the changes.
8. To add a related account to a household, click **+** adjacent to the Related Accounts section.
    1. Search for and select the related account.
    2. Select a role for this account.
        
        For example, if you want to add Adam's Trust as a related account to the Adam's Household, the related role might be Household-Trust.
    3. Save the changes.