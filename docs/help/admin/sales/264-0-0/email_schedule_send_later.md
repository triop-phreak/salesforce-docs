---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27da3022b76a061e739c104b287e0b5a3a471b49adac42991eed1a6268fa1b91
title: Set Up Send Later for Your Sales Reps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_schedule_send_later.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_schedule_send_later.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dbbc6f14d637136bd95cc57d5e01a0dacd44bf99f086f3a7bb1c65d729dd83e
description: As sales reps send emails to leads and contacts, they can schedule the emails so that they arrive at the most optimal time. Set up Scheduled Emails in Lightning Experience so that reps can update the content of a scheduled email and change its scheduled date and time.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Send Later for Your Sales Reps

As sales reps send emails to leads and contacts, they can schedule the emails so that they arrive at the most optimal time. Set up Scheduled Emails in Lightning Experience so that reps can update the content of a scheduled email and change its scheduled date and time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud and included in <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance,</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139788e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139788e64 ">To send email:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139788e64 ">Send Email permission and access to the record the email is sent from</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139788e64 ">To schedule an email to send later:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139788e64 ">
              <p>Use Inbox user permission, available with a Sales Engagement, Sales Cloud Einstein, or
                Inbox license</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Sales Engagement Basic user permission</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139788e64 ">To edit a page layout:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139788e64 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Enhanced email must be enabled.

1. Go to an object home page or the Salesforce home page where you want sales reps to manage scheduled emails.
2. Click the gear icon and select **Edit Page**.
3. Add the Send Email Later - Pending List component to the page and save the change.
    
    The Send Email Later - Pending List component creates a list of scheduled emails that have yet to send.

#### See Also

- [Things to Know About Using Send Later](https://help.salesforce.com/s/articleView?id=sales.email_schedule_send_later_things_to_know.htm&release=264.0.0&type=5 "Review these considerations about scheduling emails and list emails to be sent later in Lightning Experience.")
- [_Lightning App Builder:_ Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
- [Standard Lightning Page Components](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components.htm&type=5&language=en_US)