---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5216b566e5fda8f8402c4b9549f0835b054411eb1a1671b9b31ab95504c4f036
title: Managing Visitors and Prospects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_prospects.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_prospects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0323ed445f37594fa859326d65867f0c4ee4a65c9f2e6c3557dd305086ebe876
description: Account Engagement helps you acquire, qualify, and convert prospects into customers. Everything starts with an unidentified visitor. After visitor provides an email address, you have a prospect and you’re ready to go. Assign prospects to users and create opportunities to track the customer journey.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Managing Visitors and Prospects

Account Engagement helps you acquire, qualify, and convert prospects into customers. Everything starts with an unidentified visitor. After visitor provides an email address, you have a prospect and you’re ready to go. Assign prospects to users and create opportunities to track the customer journey.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

- **[Anonymous Visitors](https://help.salesforce.com/s/articleView?id=mktg.pardot_visitors.htm&release=264.0.0&type=5)**  
    An anonymous visitor is someone who has visited a page with your tracking code on it, but hasn’t converted to a prospect yet. Prospects are visitors who have an associated email address in Account Engagement.
- **[Active Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_active_propect.htm&release=264.0.0&type=5)**  
    An active prospect has performed an activity, such as submitting a form, visiting a page, or clicking a link. Active prospects have a green person icon next to their name. A prospect who has never been active has a red person icon.
- **[How a Prospect’s Source Field Is Populated](https://help.salesforce.com/s/articleView?id=mktg.pardot_how_source_field_populated.htm&release=264.0.0&type=5)**  
    The value in a prospect’s source field is determined by the referring URL. The referring URL is the page the visitor was on before they visited a page with tracking code for the first time. Account Engagement pulls in source data when the referring URL is present and matches up with the expected website for a given vendor.
- **[Prospect Audits](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_audits.htm&release=264.0.0&type=5)**  
    Each prospect record includes an audit table that displays details about changes to the record.
- **[Prospect List Table Views](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_list_views.htm&release=264.0.0&type=5)**  
    Marketing, administrator, and sales manager users can change the prospect table view to sort and filter prospects by category.
- **[Prospect Table Actions](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospects_table_actions.htm&release=264.0.0&type=5)**  
    Apply mass actions to the prospect table without having to use an automation rule. You can select the entire table or individual prospects.
- **[Add Prospects Manually](https://help.salesforce.com/s/articleView?id=mktg.pardot_create_prospect_manually.htm&release=264.0.0&type=5)**  
    If you often meet prospects in person or want to test a prospect record, you can create a prospect record manually.
- **[Assigning Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_assignment.htm&release=264.0.0&type=5)**  
    Assign a prospect to an Account Engagement user to give the user ownership of the record and sync it to Salesforce. You can manually assign a prospect or use automation rules and completion actions to assign a prospect to the appropriate rep based on activity and information.
- **[Delete or Undelete Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_deleting_prospects.htm&release=264.0.0&type=5)**  
    When you delete a prospect, the record is moved to the recycle bin. From the recycle bin, you can restore the prospect or permanently delete the record. Deleting a prospect doesn’t delete the record that it’s syncing with in Salesforce.
- **[Merge Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_merge_prospect.htm&release=264.0.0&type=5)**  
    Duplicate prospects sometimes end up in your database. You can merge up to three prospects at once and select one to be the primary. When merged, the activities of the merged prospects are aggregated, and Account Engagement recalculates the primary prospect’s score. Non-primary prospects are permanently deleted and don’t go to the recycle bin.
- **[Export Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_export_prospects.htm&release=264.0.0&type=5)**  
    Export prospects in CSV format to perform a bulk update, fix sync errors, or use prospect data for external reporting.
- **[Importing Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_imports.htm&release=264.0.0&type=5)**  
    You can import a CSV file of new prospects or perform a bulk update of existing prospects.
- **[Tracking Prospect Field Updates](https://help.salesforce.com/s/articleView?id=mktg.pardot_updated_at_field.htm&release=264.0.0&type=5)**  
    The Updated At field displays the date and time that the prospect record was last updated. Account Engagement users and prospects can trigger changes to this field.
- **[Tracking Most Recent Prospect Activity](https://help.salesforce.com/s/articleView?id=mktg.pardot_last_activity_field.htm&release=264.0.0&type=5)**  
    The Last Activity field shows the date and time a prospect last interacted with your marketing assets. The field updates when a prospect takes an action, such as clicking a link or submitting a form. Most prospect activity updates the Last Activity field, but there are some exceptions. The field doesn’t update if the activity is the initiated by an Account Engagement user, such as sending an email.
- **[Managing Prospects with Excessive Tracked Activity](https://help.salesforce.com/s/articleView?id=mktg.mcae_prospects_high_activity_parent.htm&release=264.0.0&type=5)**  
    When a prospect’s activity levels are high enough to impact performance for your business unit, Account Engagement pauses activity tracking for the prospect. Often, this level of activity is the result of a bot.
- **[Prospect Actions](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_actions.htm&release=264.0.0&type=5)**  
    In Account Engagement, actions are applied to prospects in various ways. Not all actions are available in every type of asset. Automation rules, completion actions, engagement programs, and segmentation rules have different available actions.
- **[Manage Prospect Mailability](https://help.salesforce.com/s/articleView?id=mktg.pardot_manually_opting_in_prospects.htm&release=264.0.0&type=5)**  
    You can view and edit a prospect’s mailability status on their prospect record in Account Engagement. If a prospect asks to be opted in or out, you must complete their request manually. You can also use the Do Not Email field to suppress prospects from marketing emails.
- **[Prospect Accounts](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_account_parent.htm&release=264.0.0&type=5)**  
    A prospect account groups prospects that work for the same company under the same umbrella, keeping all the information about the company in one place. Use prospect accounts to reduce duplication and keep information consistent across prospect records. If you use Salesforce, this account information syncs from Salesforce to Account Engagement.