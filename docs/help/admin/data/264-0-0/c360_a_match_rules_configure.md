---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd6ec547d5169dc667c64527a3ae2c78959870806c10eeeceb51c694a61a4918
title: Configure Identity Resolution Match Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_match_rules_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_match_rules_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5899cb5658b8d9316a2809fcd27e34c28722819b274769e05aca74732f41768f
description: Specify how identity resolution identifies matching records in Data 360.
products:
  - Data 360
release: "264"
---
# Configure Identity Resolution Match Rules

Specify how identity resolution identifies matching records in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d92240e69">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92240e69 ">To configure match rules</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92240e69 ">
              <p>Permission set:</p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To create or edit match rules:

1. Go to the record homepage of your identity resolution ruleset.
2. In Match Rules, click **Configure** or **Edit**.
3. Click **Add Match Rule**.
    
    Select a default match rule or click **Custom Rule** to create your own. To create a match rule based on party identifier or an external identity link, create a custom rule.
4. Click **Next**.
5. Edit, add, or delete criteria for your match rule. To create a match rule based on party identifier, select the Party Identification data model object and the Identification Number field. To create a match rule based on an external identity link, select the Identity Match data model object and the Identity Match Type field.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)
    
    Tip Matching on a single contact point isn’t recommended to avoid over grouping, except for unique external identifiers like a party identifier. Matching on single data point, such as phone number or email alone, could mix household members with a shared contact point into a single unified profile. By adding more match criteria, like name or email, you’re less likely to mix household members into a single unified profile.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Each ruleset must have at least one match rule. You can't delete the last match rule from a ruleset. To stop a ruleset from running, delete it.
6. To set up cross-object matching, case sensitive matching, or allow blank values to match, click Configure to access the advanced criteria settings. For cross-object matching, the object you want to match to must be modeled properly.
7. Name your match rule with 80 characters or less.
8. Click **Save**.

After saving the ruleset, optionally add filter conditions to control which source records enter the matching process.

To filter records, open the Filters section of the ruleset and define conditions using fields from the primary data model object.

- **[Configure Real-Time Matching in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_configure_real_time_matching.htm&release=264.0.0&type=5)**  
    You can configure any ruleset for real-time matching after its first ruleset run is completed by creating a real-time data graph based on the ruleset’s output unified profile data model object.