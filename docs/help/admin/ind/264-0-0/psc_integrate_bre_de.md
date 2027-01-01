---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3710c16b163757d2e9f4e338330a8b5e109412546a5365df59b9567305a7fc2
title: Integrate Business Rules Engine with Decision Explainer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_integrate_bre_de.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_integrate_bre_de.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cea271627730d3dedbc5aaa10403808751265940882300223528890d3995e217
description: Make your form and business rule available to Decision Explainer so that reviewers in Public Sector can access decision logs.
products:
  - Public Sector
release: "264"
---
# Integrate Business Rules Engine with Decision Explainer

Make your form and business rule available to Decision Explainer so that reviewers in Public Sector can access decision logs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107415e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107415e60 ">To configure guided flows with Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107415e60 ">OmniStudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107415e60 ">To use Decision Explainer entities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107415e60 ">Decision Explainer Service Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107415e60 ">To use Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107415e60 ">Rule Engine Designer</td>

          </tr>
        </tbody>
      </table>

With Business Rules Engine, you can automate the calculation of fees based on certain factors. For example, a salon must pay an application fee for a new business license. The application fee amount may vary depending on the zip code of the establishment, the number of chairs in the salon, or a combination of these factors.

To automate fee calculation with Business Rules Engine, set up decision matrices to store the base fee amounts for each factor, such as zip code and chair quantity. Then, configure an expression set to calculate the total fee based on the input parameters.

When the constituent submits the application, an expression set action step in the Omniscript invokes the expression set, which automatically determines the fee by processing the input data through the conditions and calculations in your expression set.

Decision Explainer then creates a log that provides the reasoning behind the fee calculation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note The ApplyforBusinessAuthorization process package is available in your org after you install the Omnistudio package, which includes sample Omniscripts and expression sets for application fee calculations.

To invoke the expression set that calculates the fee, add an expression set action step to the Omniscript.

1. In the Omnistudio app, from the app navigation menu, select **Omniscripts**.
2. Select the Omniscript version for your application.
3. Click **New Version**.
4. Add an Expression Set Action step.
    1. In the Build panel, expand **Actions**.
    2. Drag an **Expression Set Action** directly below the Set Values step that sets the input data for the expression set.
    3. In the Properties panel, name the expression set action. For example, enter GetLicenseFeeExplanation.
5. In the Properties panel of the expression set action, under Remote Options, select **\+ Add New Key/Value Pair**, and add these key-value pairs.
    
    | Key | Value |
    | --- | --- |
    | explainabilitySpecName | Enter the dev name provided in the explainability action definition record that calculates the license fee. For example, enter License\_Fee\_Calculation. |
    | actionContextCode | Enter the record ID to which you want to associate the action logs. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note You can’t edit the properties of an active Omniscript.
    
    Omnistudio saves your work automatically.

#### See Also

- [Automatically Create a Fee for an Inspection or Enforcement Action](https://help.salesforce.com/s/articleView?id=ind.psc_admin_rtf_sf_flow.htm&release=264.0.0&type=5 "Build automation that creates a regulatory transaction fee from an inspection visit or a violation enforcement action in Public Sector.")