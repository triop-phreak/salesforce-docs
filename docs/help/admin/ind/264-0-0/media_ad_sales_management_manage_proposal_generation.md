---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92b2c5ca025a5eee4f1ebbf33cd737aa964ca09e22efa49437fa22e9491c5ddb
title: Create a Pitch Deck for Media Proposals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_proposal_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_proposal_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9683e20aca33892ebb7c92a901ad533cf43e0136db52d740e6526bdfa38a05a
description: After the proposals for an advertisement campaign are ready, sales reps can generate a pitch deck for the advertisement campaign. Sales reps can either choose to generate a pitch deck for all the proposals, for individual proposals, or a specific set of proposals.
products:
  - Media
release: "264"
---
# Create a Pitch Deck for Media Proposals

After the proposals for an advertisement campaign are ready, sales reps can generate a pitch deck for the advertisement campaign. Sales reps can either choose to generate a pitch deck for all the proposals, for individual proposals, or a specific set of proposals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38501e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38501e62 ">To create a pitch deck:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38501e62 ">
              <p>Media Cloud Runtime permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">DocGen User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before sales reps create a media proposal, they must ensure that the admin has already configured Salesforce Document Generation to generate pitch decks for media proposals. See [Configure Omnistudio Document Generation for Pitch Decks](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_pitch_deck.htm&release=264.0.0&type=5 "Media planners and sales reps can generate branded pitch decks for their media proposals. To generate pitch decks for media proposals, Salesforce Document Generation is used. Admins have to configure Salesforce Document Generation to enable media planners and sales reps to generate pitch decks in their preferred formats.").

1. Open the opportunity that consists of the proposals for which you want to generate a pitch deck.
2. From the quick actions, click **Manage Media Proposals**.
3. On the Proposal Builder, select the proposals for which you want to generate a pitch deck.
4. Click **Generate Pitch Deck**.
    
    A new tab opens.
5. Review the details of the selected proposals before you generate the pitch deck.
6. Select the format of the pitch deck and the design document template that's used to generate the pitch deck.
    
    For example, select Microsoft PowerPoint as the format and Summer '25 New Customer Campaign as the template.
7. Click **Generate**.
    
    The pitch deck is generated and attached to the opportunity.
8. After the pitch deck is generated, click **View Pitch Deck**.
    
    The opportunity's Notes and Attachment list view opens in a new tab.
9. You can review and download the pitch deck from the list view.