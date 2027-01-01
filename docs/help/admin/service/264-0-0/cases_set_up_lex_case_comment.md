---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1e717bd88936a57e7368971d754fb07e7ee73ff8978a8fe94ed794bed4e119a
title: Create a Case Comment Quick Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_set_up_lex_case_comment.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_set_up_lex_case_comment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bd21820c8b93a764b3500d2b757cebbe416729992013988852c250e714e1c46
description: To let your support reps create case comments from the case feed publisher in Lightning Experience, create a Case Comments quick action and add it to the case page layout.
products:
  - Service Cloud
release: "264"
---
# Create a Case Comment Quick Action

To let your support reps create case comments from the case feed publisher in Lightning Experience, create a Case Comments quick action and add it to the case page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123317e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123317e58 ">To set up cases for Lightning Experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123317e58 ">
              <p>Manage Cases</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

In Salesforce Classic, you can add the Internal Comments field, which created Case Comments, to the Close Case button. Your support reps can then close a case and add a case comment at the same time.

In Lightning Experience, the Internal Comments field isn’t available, so you must create a separate quick action for closing a case and one for creating a case comment.

1. From Setup, click the **Object Manager** tab. Select **Cases**, and open the **Buttons, Links, and Actions** setup page.
2. Click **New Action**.
3. For Action Type, select **Create a Record**.
4. For Target Object, select **Case Comment**.
5. For Standard Label Type, select **None**. For Label, enter Case Comment. The Name field is auto-filled. Optionally, enter a description and success message.
    
    ![Screenshot of the action details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/case_feed_case_comment_action_lex_create.png)
6. Click **Save**.
7. To choose the fields users see, customize the action’s layout, and click **Save**.
    
    Keep these things in mind.
    
    - The Body field is always required, even if Required isn’t selected in its Field Properties dialog (invoked when you double-click the field).
    - The Public field is available only if you have Experience Cloud sites enabled.
    - The Public field is labeled “Published” in the quick action layout editor.
8. Go to the Case Page Layouts setup page, and [edit your case layout](https://help.salesforce.com/s/articleView?id=service.case_interaction_add_actions_to_page_layout_lex.htm&release=264.0.0&type=5 "Make actions available to your service reps by adding them to the Salesforce Mobile and Lightning Experience Actions section in the case page layout.").
    
    Drag the new quick action to the Salesforce Mobile and Lightning Experience Actions section, and click **Save**.

When support reps click the action from the Service Console, they see:

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_example.png)

Example

![Screenshot of the Case Comment action in the case feed publisher.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/case_feed_case_comment_action_lex.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip In the Lightning App Builder, you can add the Case Comments related list to the case page. Then your support reps can also create case comments directly from the related list using the New button. They can also edit and delete comments.

![Screenshot of Case Comment related list with New button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/case_feed_close_action_lex_create_comment_rl.png)

![Screenshot of Case Comment related list with Edit and Delete button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/case_feed_close_action_lex_edit_comment_rl.png)