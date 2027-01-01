---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21460995ceeb6078b65075c9b37e105fdd80ae97807fae2ae7e8ccaec618fd74
title: Match Procurement Data to Emission Factors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_link_to_emission_factors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_link_to_emission_factors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e16e3314ca412c0d351e9592cd85c8bbab099a08e05c029cd1ce222dde2f1b4
description: To convert spent amounts into scope 3 emissions and to categorize the emissions into greenhouse gas (GHG) categories, match procurement data to emissions factor data.
products:
  - Net Zero
release: "264"
---
# Match Procurement Data to Emission Factors

To convert spent amounts into scope 3 emissions and to categorize the emissions into greenhouse gas (GHG) categories, match procurement data to emissions factor data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28151e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28151e72 ">To manage procurement categories and map them to standard procurement emission
              categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28151e72 ">Scope 3 Procurement Hub User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28151e72 "> To get insights into your environmental, social, and governance data within Net Zero
              Cloud with Einstein generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28151e72 ">Use Einstein for <span>Net Zero Cloud</span></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28151e72 ">To apply an emissions factor to the Scope 3 GHG category via Einstein generative
              AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28151e72 ">Use Einstein for Scope 3 Procurement Hub</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)

Important Only the user who created the records or who has Modify All Records access to the records can view or modify the record. Users who haven’t created the procurement emissions factor set and the procurement records or who have View All Records access to the records can’t update the procurement data while matching procurement data to emissions factor data. To enable a user to view the procurement records created by other users, your Salesforce administrator must enable the Modify All Records access for the user on the required objects. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

1. From the Scope 3 Hub, click **Procurement Data Management**, and then locate the scope 3 procurement summary to match.
2. In the action dropdown menu, select **Match Emission Factors**.
    
    ![match emission factors pulldown menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/match_emission_factors.png)
3. Select the procurement emissions factor set item and the spending categories to group the emissions factors by.
    
    Values are shown if the dataset has values in these columns. Select all categories for the most detailed matching, or just spending category 1 for more general matching.
4. Click **Next**.
    
    If either spending category 2 or spending category 3 is included for grouping, then the matching screen is filtered to show a single spending category 1 value. If only spending category 1 is included for grouping, then all spending category 1 values are shown.
    
    The rows represent unique combinations of the spending categories represented in the data. Each unique grouping of categories appears only one time.
5. Select one or more rows, and then take one of these actions.
    
    - To let generative AI review and match the procurement summary data to emissions factors, enable **Let Einstein assign GHG categories and Emission Factors**, and then click **Update Selected Rows**.
        
        To manage scope 3 procurement hub in Net Zero Cloud with generative AI, turn on Einstein for Scope 3 Procurement Hub. See [Enable Einstein for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_einstein_settings_for_netzero.htm&type=5&language=en_US).
        
        This feature uses [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US) and consumes Einstein Requests. [Einstein Generative AI Features](https://help.salesforce.com/s/articleView?id=ai.generative_ai_solutions.htm&type=5&language=en_US) are provided on a separate infrastructure with different security protections and physical hosting locations than the Services. See [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/).
    - To manually match the procurement summary data to emissions factors, select a Scope 3 GHG Category, an emissions factor name, and then click **Update Selected Rows**.
    
    Unsaved changes appear highlighted.
6. Apply emissions factors in batches until all rows are updated.
7. After matching all rows for the spending category 1 filter, match the next spending category until all categories are matched.
8. Monitor your progress with the progress bar at the bottom of the screen. You can also use the spending category picklist groupings to determine the spending category values that are unmatched.
9. Monitor your progress with the progress bar at the bottom of the screen.
    
    You can also use the spending category 1 picklist groupings to determine which spending category 1 values must still be matched.
    
    ![categories picklist groupings pulldown menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/picklist_groupings.png)
10. If necessary, filter rows to show all rows, only matched rows, or only unmatched rows.
    
    The row filter works with the spending category filter.
11. Save your changes at any time.
    
    Saving a matched row updates all scope 3 procurement item records within the dataset that match the shown grouping of spending category fields.
12. You can exit and return to continue matching later if desired.
13. To leave the page without saving your changes, click **Cancel**.
14. Save your changes.

#### See Also

- [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&type=5&language=en_US)