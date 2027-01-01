---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b2364a275c24febd01b6baafcb17603bcb60228dcfafea29bac4d9ed8a5cd61
title: Manage Procurement Emissions Factor Sets Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_manage_emission_dataset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_emission_dataset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcdb7ecbffd92f037d7b33826bd5b8999180f7780e51d72985801256c2754d3c
description: Use Net Zero Cloud’s United States Environmentally-Extended Input-Output (USEEIO) dataset to match emissions factors with your company data or to import your own emissions factor calculation model data.
products:
  - Net Zero
release: "264"
---
# Manage Procurement Emissions Factor Sets Data

Use Net Zero Cloud’s United States Environmentally-Extended Input-Output (USEEIO) dataset to match emissions factors with your company data or to import your own emissions factor calculation model data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3721e75">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3721e75 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3721e75 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Procurement emissions factor sets are the reference data used to compute emissions from spending amounts. These datasets are derived from econometric models run in a particular calendar year for a particular currency. Typically, procurement emissions factor sets are set up to represent national or trans-national economies and their corresponding currencies, as emissions rates per spent amount vary across the world. For information about loading emissions factors reference data, see [Manage Reference Data In Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_reference_data.htm&language=en_US).

Procurement emissions factor sets contain a group of emissions factors for the same year and currency as the dataset. Emissions factors are matched to a greenhouse gas (GHG) scope 3 category. Emissions factors are used with procurement data to calculate emissions and to classify the emissions into GHG scope 3 categories.

Net Zero Cloud provides USEEIO procurement emissions factor sets. You can also import your own emissions factor datasets. We recommend that you match all emissions factors to a GHG scope 3 category before using the procurement emissions factor sets with your procurement data. If procurement data is matched to an uncategorized emissions factor, the emissions roll up into the uncategorized scope 3 category.

- **[Review USEEIO Scope 3 Category Matches](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_review_useeio_scope3_category_matches.htm&release=264.0.0&type=5)**  
    Set up the United States Environmentally-Extended Input-Output (USEEIO) emissions factor scope 3 dataset.
- **[Match Procurement Emissions Factor Sets to GHG Scope 3 Categories](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_match_eeio_categories.htm&release=264.0.0&type=5)**  
    To normalize data for reporting, match Procurement Emissions Factor Sets to Greenhouse Gas Protocol scope 3 categories. Matching emissions to GHG categories eases matching procurement data to scope 3 categories later.

#### See Also

- [Actions in Lightning Experience](https://help.salesforce.com/articleView?id=platform.actions_in_lex.htm&type=5&language=en_US)