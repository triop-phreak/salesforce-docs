---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f90c1efad88aeceed8b1beb9581d7719c76644c72a64ec7aba69ab3a44d2d75c
title: Match Procurement Emissions Factor Sets to GHG Scope 3 Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_match_eeio_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_match_eeio_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c6886c3110aad2fe21bf833fff671c586cf1c2c3b88e0f4045379a13c1f7b2f
description: To normalize data for reporting, match Procurement Emissions Factor Sets to Greenhouse Gas Protocol scope 3 categories. Matching emissions to GHG categories eases matching procurement data to scope 3 categories later.
products:
  - Net Zero
release: "264"
---
# Match Procurement Emissions Factor Sets to GHG Scope 3 Categories

To normalize data for reporting, match Procurement Emissions Factor Sets to Greenhouse Gas Protocol scope 3 categories. Matching emissions to GHG categories eases matching procurement data to scope 3 categories later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24557e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24557e72 ">To manage procurement categories and map them to standard procurement emission
              categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24557e72 ">Scope 3 Procurement Hub User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24557e72 "> To get insights into your environmental, social, and governance data within Net Zero
              Cloud with Einstein generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24557e72 ">Use Einstein for <span>Net Zero Cloud</span></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24557e72 ">To apply an emissions factor to the Scope 3 GHG category via Einstein generative
              AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24557e72 ">Use Einstein for Scope 3 Procurement Hub</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)

Important Only the user who created the records or who has Modify All Records access to the records can view or modify the record. Users who haven’t created the procurement emissions factor set records or who have View All Records access to the records can’t update the GHG Scope 3 Category in Match Emission Factors to Scope 3 Categories screen in Scope 3 Hub. To enable a user to view Procurement Emissions Factor Set records created by other users, your Salesforce administrator must enable the Modify All Records access for the user on the required objects. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

1. From the Scope 3 Hub, click **Manage Procurement Emissions Factor Set**, and then locate the procurement emissions factor set to match.
2. In the actions menu, select Match Categories.
    
    ![match categories pulldown menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/match_categories.png)
3. If necessary, filter the rows by using a combination of these options:
    
    - Economic Sector Category field,
    - Emissions Factor name using a ‘contains...’ search, or
    - Show Emissions Factors to show all, only matched, or only unmatched rows
4. Take one of these actions.
    
    - To let generative AI review multiple emissions sets and match the emission factor item set with the Scope 3 GHG categories, enable **Let Einstein assign GHG categories**, select the rows to apply the category to, and then click **Update Selected Rows**.
        
        To manage scope 3 procurement hub in Net Zero Cloud with generative AI, turn on Einstein for Scope 3 Procurement Hub. See [Enable Einstein for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_einstein_settings_for_netzero.htm&type=5&language=en_US).
        
        This feature uses [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US) and consumes Einstein Requests. [Einstein Generative AI Features](https://help.salesforce.com/s/articleView?id=ai.generative_ai_solutions.htm&type=5&language=en_US) are provided on a separate infrastructure with different security protections and physical hosting locations than the Services. See [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/).
    - To manually match the emission factor item set with the Scope 3 GHG categories, choose a GHG Scope 3 Category, select the rows to apply the category to, and then click **Update Selected Rows**.
    
    Unsaved changes appear highlighted.
    
    ![choose scope3 category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/choose_scope3_category.png)
5. Apply GHG Scope 3 Categories in batches until all rows are updated.
6. Monitor your matching progress bar with the progress bar at the bottom of the screen.
7. Do one of these actions:
    - Save your changes anytime during the procedure.
    - To leave the page without saving your changes, click **Cancel**.
        
        You can also leave the matching and then return and continue later if necessary.
8. Review the emissions factors to scope 3 matching.
9. To edit the record, in the actions menu select **Edit**.
10. To indicate that the dataset is ready for use, select **Complete**.
11. Save your changes.

#### See Also

- [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&type=5&language=en_US)