---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f87033a6c5bded213de0a0c9276253303a082a4cb4275d6dc32924624035aa98
title: Use the Email Action in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_send_email_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_send_email_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff50aed797366cd0bde1de0dda931e0bb425e5f60315c961696f4edf99c695ae
description: The Lightning Email action allows emails to be sent from anywhere in Salesforce. It allows greater customization, such as adding and removing fields or specifying predefined values. The action also supports all objects which have activities enabled, and can be invoked from anywhere in Lightning Experience.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Use the Email Action in Lightning Experience

The Lightning Email action allows emails to be sent from anywhere in Salesforce. It allows greater customization, such as adding and removing fields or specifying predefined values. The action also supports all objects which have activities enabled, and can be invoked from anywhere in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Which Email Action Are You Using in Lightning Experience?](https://help.salesforce.com/s/articleView?id=sales.email_send_action_which_one.htm&release=264.0.0&type=5)**  
    There are two Lightning Email actions: one for the desktop and one for mobile.
- **[Email Action Considerations](https://help.salesforce.com/s/articleView?id=sales.send_email_action_considerations.htm&release=264.0.0&type=5)**  
    Before working with the Email action, be aware of these limitations.
- **[Troubleshoot the Email Action](https://help.salesforce.com/s/articleView?id=sales.send_email_action_troubleshoot.htm&release=264.0.0&type=5)**  
    If you’re having trouble with the Email action, review these tips.
- **[Confirm That Global Layouts Have the Correct Email Action](https://help.salesforce.com/s/articleView?id=sales.send_email_action_global_layout.htm&release=264.0.0&type=5)**  
    Although the Email action is only available in Lightning Experience, it must be included min the Quick Actions in the Salesforce Classic Publisher section of the page layout. That way, the action is available in every layout that inherits from the global layout. The action must also be in the global layout to enable Email in the Global actions menu, use reply/forward, use email in Assistant, and use email in Opportunity Insights.
- **[Confirm That Record Layouts Are Using the Correct Email Action](https://help.salesforce.com/s/articleView?id=sales.send_email_action_record_layout.htm&release=264.0.0&type=5)**  
    Confirm that the “Send Email” action is in the appropriate section of each record layout.
- **[Create Additional Email Actions in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_send_email_action_create.htm&release=264.0.0&type=5)**  
    Include the Email action on layouts to make emailing more convenient.
- **[Fields Available on the Email Quick Action](https://help.salesforce.com/s/articleView?id=sales.send_email_quick_action_fields.htm&release=264.0.0&type=5)**  
    After you create an Email quick action, you can customize the fields displayed for the action. Drag fields from the Email Message Fields palette to the email layout.
- **[Create Predefined Field Values for Email Recipients in the Send Email Action](https://help.salesforce.com/s/articleView?id=sales.send_email_action_predefined_fields.htm&release=264.0.0&type=5)**  
    By default, we prepopulate the To: field with a contact or lead email address when you open the email action from the contact or lead record home pages. Extend this behavior to other objects and also predefine the To:, Cc:, or Bcc: fields.