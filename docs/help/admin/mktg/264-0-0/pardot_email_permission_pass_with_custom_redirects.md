---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 441ff04cacea96d656d4161fc0ae52098faf2b570e2a863f58e9fe6e40f16440
title: Use Custom Redirects for a Permission Pass
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_email_permission_pass_with_custom_redirects.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_email_permission_pass_with_custom_redirects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e9da25786edf632bb7b00987e6656ab637d24af48c17bd644f98a84aa6ed47b
description: You can create a landing page for permission pass recipients and set up a redirect that tracks when your prospects visit. Then use an automation rule to clean your list.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Use Custom Redirects for a Permission Pass

You can create a landing page for permission pass recipients and set up a redirect that tracks when your prospects visit. Then use an automation rule to clean your list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19938e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19938e56 ">To create custom redirects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19938e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a landing page with Thank You content.
2. Create a custom redirect to the new landing page.
3. Send a list email that includes the redirect link to ask prospects to opt in to your list.
4. In the redirect report, select the prospects with at least one click, and add an “opted in” tag to them.
5. To remove prospects that haven’t responded or opted in, create and run an automation rule with the following criteria.
    
    - Prospect list **\[is member of\]****\[email list name\]**.
    - Prospect tag **\[isn’t\] \[opted in\]**.
    - Completion action: Change prospect default field **\[Do Not Email\]** to **\[Do Not Email\]**.

For best results, wait between 7 and 14 business days for prospects to receive and respond to your email.

You don’t need to do anything in Salesforce to reflect these changes. The prospect’s Salesforce Do Not Email field is updated automatically.

#### See Also

- [Track Link Clicks](https://help.salesforce.com/s/articleView?id=mktg.pardot_content_custom_redirects.htm&release=264.0.0&type=5 "Use custom redirects to track banner ad clicks, links to third-party sites, links on social media, and access to files hosted outside of Account Engagement. Clicks are tracked as an activity on a prospect’s record. You can get an overview of the redirect’s performance with the custom redirect report.")
- [Create an Automation Rule](https://help.salesforce.com/s/articleView?id=mktg.pardot_automation_rule_create.htm&release=264.0.0&type=5 "Create an automation rule to perform criteria-based actions on prospects.")