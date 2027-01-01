---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a372a7ff9b7a6bb5908fff732dfa65035e837a2a4f1f06600a582f9e9105d271
title: Customize the Self-Service Portal Log a Case Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/customize_the_log_a_case_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.customize_the_log_a_case_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 046fff3323f89c52c509991158bdb95ee41d678613534e031b9bfa0ae907045c
description: The Log a Case Page on the Self-Service portal lets users submit new cases to your customer support team. Customize the page by creating a page message, adding merge fields, and choosing the case fields you want to include.
products:
  - Service Cloud
release: "264"
---
# Customize the Self-Service Portal Log a Case Page

The Log a Case Page on the Self-Service portal lets users submit new cases to your customer support team. Customize the page by creating a page message, adding merge fields, and choosing the case fields you want to include.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d39226e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39226e54 ">To modify Self-Service pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39226e54 ">
              <p>Manage Self-Service Portal </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Starting with Spring ’12, the Self-Service portal isn’t available for new Salesforce orgs. Existing orgs continue to have access to the Self-Service portal.

New cases submitted from this page are automatically created in Self-Service and assigned to the support representative or queue defined by your case assignment rules.

1. From Setup, enter Self-Service Portal in the Quick Find box, then select **Settings**.
2. In the Portal Pages list, click **Edit** next to Log a Case Page.
3. Select the Show Log a Case Page checkbox.
4. Select Show Message to display a message on this page.
5. If you enabled a page message, enter it in the text box, using the formatting toolbar to change the size, color, or font.
    
    Select Show HTML to view and edit your page message in HTML. You can’t save any JavaScript as part of your custom code, and can only use certain HTML elements and attributes.
6. Optionally, insert merge fields for data that you want to replace dynamically.
7. Click **Save**.
8. To change the fields that display on the page, click the **Page Layout** link. If a case field is tied to a validation rule, the rule can prevent Self-Service portal users from logging a case if they do not have access to fill in that field. Consider making those fields visible on the Log A Case page.
9. Click **Save** at any time to finish.
10. To see how your Log a Case Page will look, click **Preview** next to Log a Case Page in the Portal Pages list. If you have customized the Self-Service style sheet, the preview shows your custom styles.

#### See Also

- [Set Up Your Self-Service Portal](https://help.salesforce.com/s/articleView?id=service.customize_selfservice.htm&release=264.0.0&type=5 "Self-Service provides an online support channel for your customers, allowing them to resolve their inquiries without contacting a customer service rep.")
- [Customize Your Self-Service Pages](https://help.salesforce.com/s/articleView?id=service.customize_selfservicepages.htm&release=264.0.0&type=5 "Customize features and settings in the Self-Service Portal.")