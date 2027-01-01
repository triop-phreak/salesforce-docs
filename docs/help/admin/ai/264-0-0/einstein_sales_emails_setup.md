---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce7896f3199ee7d7e787c59310f164a88e19cf8400f6ae90d2a41c47a9181a3e
title: Set Up Sales Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_emails_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_emails_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2de1147dfc82a5159a19e27a3de8e7e08a26d5e55b3e7de8bc037b216933fc1
description: Get ready to add AI generated Sales Emails to your sales team’s toolbox. Turn on Sales Emails in Setup and then assign a permission set to your sales reps. If you use Gmail or Outlook email integrations, add the Einstein Sales Emails component to customized email application panes. Then your sales reps can use Einstein where they normally work.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Set Up Sales Emails

Get ready to add AI generated Sales Emails to your sales team’s toolbox. Turn on Sales Emails in Setup and then assign a permission set to your sales reps. If you use Gmail or Outlook email integrations, add the Einstein Sales Emails component to customized email application panes. Then your sales reps can use Einstein where they normally work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Einstein for Sales add-on, which is available for an extra cost in <strong>Performance</strong> and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2769e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2769e43 ">To set up Sales Emails:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2769e43 ">Customize Application and Manage Users</td>
          </tr>
        </tbody>
      </table>

[Watch a demo](https://salesforce.vidyard.com/watch/iGVPAuCqV89eVsjRBhFeB9).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

Sales emails requires separate activation in sandbox orgs.

1. From Setup, enter Einstein for Sales in the Quick Find box, then select **Einstein for Sales**.
2. Turn on Sales Emails. It can take a few minutes before it’s ready to use.
    
    After Sales Emails is enabled, the Einstein Sales Emails user permission, permission set, and Lightning component are available.
    
    ![Einstein for Sales setup page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/einstein_sales/images/einstein_gpt_setup_page.png)
3. Assign the Einstein Sales Emails permission set to your users.
4. **Optional:** Customize email application pane layouts for the Outlook and Gmail email integrations.
    
    When you use Salesforce email integrations for Outlook or Gmail, the Einstein Sales Emails component is automatically added to the default layout for the email application pane. If you customized the email application pane, add the component to your layout.
    
    1. From Setup, enter Gmail in the Quick Find box, then select **Gmail Integration and Sync**. Expand the section Let users access Salesforce records from Gmail. Under Email Application Panes, edit your custom layouts.
    2. Drag the Einstein Sales Emails component onto the layout.
    3. Repeat these steps for Outlook on the Outlook Integration and Sync page in Setup.
    
    ![The Einstein Sales Emails component in the app builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/einstein_sales/images/einstein_gpt_sales_builder_component.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_important.png)

Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before sharing externally, review the output for accuracy and safety. You assume responsibility for the output when sharing.

#### See Also

- [Considerations for Generative AI Sales Emails](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_emails_considerations.htm&release=264.0.0&type=5 "Sales Emails lets your team use generative AI to create personalized and contextualized emails to send to your contacts and leads. But whether you’re an admin setting things or a sales rep powering through your day, keep these considerations in mind.")
- [Understand How Generative AI Creates Sales Emails](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_emails_overview.htm&release=264.0.0&type=5 "Sales Emails lets busy sales reps to speed up and expand deals through personalized and informed content that buyers love. Generative AI creates personalized emails for contacts and leads, and personalizes and contextualizes the emails, a method known as grounding. Learn about email types, how your data is used, and how Salesforce tracks usage.")
- [Draft a Sales Email with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_emails_draft.htm&type=5&language=en_US)
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Customize the Email Application Pane for Outlook and Gmail](https://help.salesforce.com/s/articleView?id=sales.email_int_setup_custom_pane_parent.htm&type=5&language=en_US)