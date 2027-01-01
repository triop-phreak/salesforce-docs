---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be69e71208518614a56cdfaf149b5f7b1e7e37f387c955059939538f86c62a7a
title: Set Up Audit History for Splits and Opportunity Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teamselling_set_up_audit_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teamselling_set_up_audit_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e848547738b1c07aaee1884ba78e6d67010b7b6bb46999c4923c96666b4c99f
description: Help your sales teams track changes to opportunity splits, opportunity product splits, and opportunity teams by enabling Audit History.
products:
  - Sales Cloud
release: "264"
---
# Set Up Audit History for Splits and Opportunity Teams

Help your sales teams track changes to opportunity splits, opportunity product splits, and opportunity teams by enabling Audit History.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58639e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58639e72 ">To enable Audit History:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58639e72 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

Before you set up Audit History, make sure opportunity splits and opportunity teams are enabled. Field History Tracking provides the logs for records created and deleted, and is enabled by default.

1. To include updates to splits and team members, select the fields you want to track in Field History Tracking. In Object Manager, go to **Fields & Relationships** in Opportunity Team, Opportunity Split, and Opportunity Product Split and select **Set History Tracking**. Select your fields and save.
2. To show Audit History on your opportunity record page so that your sales team can view changes, create an Audit History tab in Lightning App Builder.
3. Then add the Audit History component to your Audit History tab.

- **[Considerations for Managing Audit History](https://help.salesforce.com/s/articleView?id=sales.considerations_for_managing_audit_history.htm&release=264.0.0&type=5)**  
    Learn how changes to opportunity splits, opportunity product splits, and opportunity team members are logged and shown in Audit History.

#### See Also

- [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US)
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
- [Enable Opportunity Splits](https://help.salesforce.com/s/articleView?id=sales.teamselling_opp_splits_enable.htm&release=264.0.0&type=5 "After meeting prerequisites, enable opportunity splits in Setup.")
- [Turn on Opportunity Teams](https://help.salesforce.com/s/articleView?id=sales.teamselling_enabling.htm&release=264.0.0&type=5 "Help your reps collaborate on specific deals by enabling opportunity teams.")