---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd7e00e8dd67f104f6355a03286688650dd37a8eab23b39cf5541817f43d1910
title: Explore Accounts Associated With an Interaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_interaction_summary_explore_accounts_associated_with_an_interactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summary_explore_accounts_associated_with_an_interactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dd5b273a9f37aada3c7052d6d3446333c46efd6a485084006db17d0fb877005
description: Use the new Interaction Related Account junction object to view all accounts for an interaction. Interaction Related Account is a junction between Interaction and Account objects. For each interaction, based on the interaction attendee details, the new junction automatically captures all accounts participating in that interaction. Then you can associate a role for each account. For example, whether the account is Primary, Legal, or Audit.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Explore Accounts Associated With an Interaction

Use the new Interaction Related Account junction object to view all accounts for an interaction. Interaction Related Account is a junction between Interaction and Account objects. For each interaction, based on the interaction attendee details, the new junction automatically captures all accounts participating in that interaction. Then you can associate a role for each account. For example, whether the account is Primary, Legal, or Audit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summaries_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and permissions for Interaction Summaries. Then learn about how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2415e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2415e65 ">To explore accounts related to an interaction:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2415e65 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

Your admin must add the Interaction Related Account related list to the Interaction record page layout.

## View Interaction Related Account Records

Add the Interaction Related Account related list to the Interaction record page layout. If you’ve enabled Einstein Activity Capture for Financial Services Cloud in Salesforce, modifying the interaction attendee details for an interaction automatically updates the Interaction Related Account related list. For example, when you remove an attendee from an interaction, the account details of that attendee are automatically removed from the Interaction Related Account related list.

1. From the App launcher, find and select **Interactions**.
2. From the Interactions list view, select the interaction for which you want to view all accounts related to that interaction.
3. Click the **Related** tab and on the **Interaction Related Account** related list you can view all accounts related to that interaction.

## Prevent Duplicate Records for Interaction Related Account Objects

You can create duplicate records for the Interaction Related Account object with the same AccountId and InteractionId fields. To manage duplicate records, you can create an Apex trigger or a record-triggered flow and effectively prevent duplicate entries.

Add a custom field to the Interaction Related Account object that stores a unique text value. In your Apex trigger or record-triggered flow, combine the AccountId and InteractionId fields into a single text value. Use the unique text value to identify and block duplicate records before saving them to the database.