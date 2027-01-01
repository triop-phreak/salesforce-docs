---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d40be32b617d652df3135fecbd9e9df491daa8aa3635ae4f63d73f0155429225
title: Create Identity Resolution Rulesets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_ruleset_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_ruleset_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c6ce5188e83c01dc9951becc859c2b669c287f27bd612b9f93591c7016c2cc6
description: Get started with identity resolution by setting up a ruleset to unify accounts, individuals, leads, or households. The primary data model object for your ruleset determines which records are unified. Match and reconciliation rules you add to your ruleset after creating it guide how records are matched.
products:
  - Data 360
release: "264"
---
# Create Identity Resolution Rulesets

Get started with identity resolution by setting up a ruleset to unify accounts, individuals, leads, or households. The primary data model object for your ruleset determines which records are unified. Match and reconciliation rules you add to your ruleset after creating it guide how records are matched.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d72591e67">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72591e67 ">To create identity resolution rulesets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72591e67 ">
              <p>Permission set:</p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. On the **Identity Resolutions** tab, click **New**.
2. Select a data space.
3. Select the primary data model object that your ruleset will be based on.
    
    - If you don’t see any objects available, make sure your data is modeled properly and that you haven’t reached the maximum number of rulesets.
    - Household unification is available only after you run a ruleset based on Individuals.
4. Add an optional ruleset ID of up to four text characters.
    
    Optionally, add a ruleset ID of up to four text characters. The ruleset ID can’t be changed and becomes part of the data model object names and API names. If you have two rulesets for an object, at least one must have a ruleset ID.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)
    
    Tip Use test as a ruleset ID. After using the test ruleset to test different combinations of match and reconciliation rules, delete the ruleset. If you delete a ruleset and want to use the same ruleset ID again later, you could encounter an error. Wait for Data 360 to finish deleting the ruleset with your desired ruleset ID and try again.
5. Click **Next**.
6. Name your ruleset and add an optional description.
    
    If your ruleset will unify individuals, you can opt to link all individuals who share the same individual ID and key qualifier.
7. If you’re creating a ruleset to unify households, select the Individual ruleset whose output will be used as the source data for the households.
8. Make a note of the data model object and API names created by the ruleset.
9. Click **Save**.

Add match rules and reconciliation rules to your ruleset.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Rulesets are scheduled to run at least one time per day after publication. To prevent unnecessary credit consumption, we recommend disabling Run jobs automatically while you're configuring a ruleset. Use the **Run Now** button to run a ruleset during configuration.

The consolidation rate on the ruleset's identity resolution summary details the results of the last successfully completed run. Compare the consolidation rates of two rulesets to determine which better meets your needs. To reduce usage costs, we recommend keeping only one active ruleset.

- **[Recommended Match Rules for Identity Resolution](https://help.salesforce.com/s/articleView?id=data.d360_a_identity_resolution_recommended_match_rules.htm&release=264.0.0&type=5)**  
    When you create an identity resolution ruleset, Data 360 recommends match rules. Select a precision level that fits your data quality and risk tolerance.
- **[Filter Source Records for Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_filter_records.htm&release=264.0.0&type=5)**  
    Control which source records enter the identity resolution processing pipeline by defining filter conditions on your ruleset's primary data model object. Filters act as a preprocessing gate, so that only records matching your conditions enter the unification pipeline. Using filters helps keep unified profiles clean and reduces credit consumption.
- **[Delete an Identity Resolution Ruleset](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_deletion.htm&release=264.0.0&type=5)**  
    Deleting a ruleset permanently removes all unified customer data, eliminates dependencies on data model objects, stops all processing of the ruleset, and deletes the history of previous runs. In some cases, it’s better to update the match or reconciliation rules instead of deleting the ruleset.

#### See Also

- [_Salesforce Help_: Configure Identity Resolution Match Rules](https://help.salesforce.com/s/articleView?id=data.c360_a_match_rules_configure.htm&release=264.0.0&type=5 "Specify how identity resolution identifies matching records in Data 360.")