---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0374b826c0a00de61b8215c49c93da6bccd811dbc6914041c509745d59620ff0
title: Get Ready to Enable Opportunity Splits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teamselling_opp_splits_enable_prep.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teamselling_opp_splits_enable_prep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58bf2df061795578b8e53f64ebfc612f5b1fa41933974d962b56118d03c51b2f
description: Before enabling opportunity splits check for mass operations in progress, inactive currencies, and automated process users related to opportunities.
products:
  - Sales Cloud
release: "264"
---
# Get Ready to Enable Opportunity Splits

Before enabling opportunity splits check for mass operations in progress, inactive currencies, and automated process users related to opportunities.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46194e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46194e75 ">To enable opportunity splits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46194e75 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. Check for mass operations in progress, and make sure that all mass operations are finished. While splits are being enabled, a script temporarily disables validation rules, Apex triggers, and workflows for opportunity team records; mass reassignment of opportunity team members; and mass transfer of accounts and opportunities.
    
    If you enable opportunity splits while you’re running a mass operation, such as Mass Transfer or Mass Reassign Team Member, enablement of splits can fail.
2. Resolve inactive currencies. If inactive currencies were active in the past, those currencies are probably still used on some opportunity records. When inactive currency is used on opportunities, the splits enablement process fails. To prevent failure, do one of the following.
    
    While splits enablement is in progress, temporarily make inactive currencies active. Delete the opportunities with the inactive currency. This solution works best when you have only a few opportunities with an inactive currency that you don’t need for reporting or historical purposes.
3. Handle automated process users related to opportunities. Opportunities owned by users created during automatic processes such as Apex triggers, workflows, and Marketing Account Engagement integration block opportunity splits enablement.
    
    To prevent the process from failing, transfer ownership of their opportunities to active users. Also, if you have few process users and you don’t need their opportunities for reporting or historical purposes, delete all of their opportunities.
4. Consider enabling opportunity splits at the end of the workday so that the process runs overnight.
    
    The process sets up a split on every opportunity, and, depending on the number of opportunity records, it can take several hours. You can still work with Salesforce while the process is ongoing.

#### See Also

- [Turn on Opportunity Teams](https://help.salesforce.com/s/articleView?id=sales.teamselling_enabling.htm&release=264.0.0&type=5 "Help your reps collaborate on specific deals by enabling opportunity teams.")
- [User Interface Settings](https://help.salesforce.com/s/articleView?id=xcloud.customize_ui_settings.htm&type=5&language=en_US)
- [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&type=5&language=en_US)
- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)