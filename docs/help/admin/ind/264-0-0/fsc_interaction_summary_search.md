---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36a7baa8c27db86d53a1547153a91e665a5bce66bbb8199b5fd72d49c5ad8944
title: Search Interaction Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_interaction_summary_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summary_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39d6cecfcb0dda8b8018d7e957a6b56378c297287a1571a5aeaf21114dbe9f3a
description: Add the Interaction Summaries component to the account page so that users can search for interaction summaries. They can search for a record based on the interaction summary title, meeting notes, next steps, or any custom text fields. The search engine uses the Salesforce Object Search Language (SOSL) to retrieve the search results.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Search Interaction Summaries

Add the Interaction Summaries component to the account page so that users can search for interaction summaries. They can search for a record based on the interaction summary title, meeting notes, next steps, or any custom text fields. The search engine uses the Salesforce Object Search Language (SOSL) to retrieve the search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summaries_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and permissions for Interaction Summaries. Then learn about how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d485e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d485e64 ">To search interaction summaries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d485e64 ">
              <p style="margin-bottom:0;" dir="ltr">Financial Services Cloud Extension OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

The Interaction Summaries component helps users to quickly find and review past interaction summaries. The component supports the use of the wildcard character asterisk (\*) in a search query, such as Joe Sm\*. The component also supports infinite scroll to load interaction summaries.

The search engine looks for matches to the search term across a maximum of 2,000 records. If you’re searching from more than 2,000 records, we recommend that you use the filters in the Interaction Summaries component for more selective search results.

1. To access interaction summary records, click the **Show More** link at the bottom of the component.
2. Preview interaction attendees and open activities.
    1. To preview interaction attendees for an interaction summary, click the interaction attendees icon (![Preview interaction summary attendees.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/interaction_summaries/images/fsc_interaction_summary_preview_attendees.png)).
    2. To preview open activities related to an interaction summary, click the open activities icon (![Preview interaction summary open activities.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/interaction_summaries/images/fsc_interaction_summary_preview_open_activities.png)).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/images/icon_note.png)
        
        Note The previews display only 30 records. To view all records, click **View All**.
3. On the Interaction Summaries component, click the sort icon (![Sort interaction summaries on the component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/interaction_summaries/images/fsc_interaction_summary_sort_interaction_summaries.png)).\`
    
    You can sort interaction summary records based on the creation date, the interaction start date and time, or the last modified date.
4. Select a sort option.
5. Choose how to populate interaction summaries.
    
    You can also choose how to populate the interaction summary records—on the Interaction Summaries component—by selecting the lookup field that the component uses to populate records.
    
    1. On the record page, click the Setup icon.
    2. Select **Edit Page**.
    3. Click anywhere on the Interaction Summaries component to select it.
    4. In the properties pane, select a value from the Lookup Field dropdown menu.
        
        The values in the dropdown menu depend on the record page that you’re editing.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/images/icon_note.png)
        
        Note For the Home page layout, the component always shows a list of interaction summaries that a user can access. You can’t override this behavior for the Home page.
6. Show or hide the New button to create interaction summaries.
    
    By default, the component shows a New button that your users can click to create interaction summaries from the component itself. You can configure the component to hide the New button.
    
    1. On the record page, click the Setup icon.
    2. Select **Edit Page**.
    3. Click anywhere on the Interaction Summaries component to select it.
    4. In the properties pane, select **Hide New button**.