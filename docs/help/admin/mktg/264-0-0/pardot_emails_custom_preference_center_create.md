---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2798777f8f5ec83d0561d8e311291917b0daca496bcc2ac83d4edd87b2e467fd
title: Create a Custom Email Preference Center Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_emails_custom_preference_center_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_emails_custom_preference_center_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68c71a2ec69455917d88ae41062aac03cd1b37bd4baee7b86b68612ef318b599
description: You can create custom email preference center pages to let your subscribers manage their email list subscriptions.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a Custom Email Preference Center Page

You can create custom email preference center pages to let your subscribers manage their email list subscriptions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76708e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76708e57 ">To create a custom email preference page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76708e57 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Email Preferences Page page.
    - In Account Engagement, select **Marketing** | **Emails** | **Preferences Page**.
    - In the Lightning app, select **Account Engagement Email** and then **Preferences Page**.
2. Enter a name for internal use.
3. Enter a title. This value populates the %%title%% variable tag if you include it in your layout template.
4. Choose a campaign.
5. Select a layout template.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)
    
    Note Don’t add the %%unsubscribe%% tag to the layout template.
6. Choose the associated lists to display on the page. You can select only the lists that are marked as public in the list’s basic information.
7. Customize the Form Content section.
8. Customize the Thank You Content. This content is displayed when the prospect submits changes.
9. When finished, click **Create Page**.

After you created the custom page, you can use it in an email by adding the email preference center tag to your email template.