---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b919d4ac6adecc3398b9de7b4a345f60a4cc23658dcb18f53b21aa94eb965e23
title: Set Up the Account Record Page for Medical Inquiries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_set_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_set_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4b86dc0691394084290e508d13e81f9284dc305fc328800261184fcfa5ff2d6
description: Add tabs and Lightning components to the Account record page so that your sales representatives and medical science liaisons can easily manage and track all inquiries related to the healthcare professional in one place.
products:
  - Life Sciences
release: "264"
---
# Set Up the Account Record Page for Medical Inquiries

Add tabs and Lightning components to the Account record page so that your sales representatives and medical science liaisons can easily manage and track all inquiries related to the healthcare professional in one place.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d230279e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230279e66 ">To set up the Account record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230279e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisite: Before you add an Inquiry related list to the Account page, [create a field set](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&type=5&language=en_US) for the Inquiry object. Include fields such as Name, Created Date, Response Contact Point Record, and Inquiry Channel Type in your preferred order to define how they appear on the Inquiry related list.

1. From Setup, go to Object Manager, and select **Account**.
2. Under Lightning Record Pages, select the Account record page and click **Edit**.
3. [Add a tab](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US) named Inquiry.
4. Drag the Related List - Life Sciences component to the Inquiry tab, and then set up these fields.
    - Object Name: Inquiry
    - Field Set Name: Enter the name of the Inquiry field set that you created.
    - Label: Inquiry
    - Icon Name: standard: work\_plan\_rule
    - Handler for update/delete: StandardUpdateDeleteHandler
    - Where Clause: Case.AccountId = '{recordId}'
    - Component name for the New action: StandardNewAction
    - Relationship Field API Name: Case.AccountId
    - View All Components: StandardViewAll
    - Show record count: True
5. Click **Activation**.
6. Click **Assign as Org Default**, and select **Desktop and Phone**.
7. Click **Next** and save your changes.

After you're done setting up Lightning components and tabs, you can [configure action buttons](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_configure_action_buttons_account_page.htm&type=5&language=en_US) on the Account record page.

#### See Also

- [_Salesforce Help_: Create and Submit a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_inquiry.htm&type=5&language=en_US)
- [_Salesforce Help_: Review and Respond to a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_respond_inquiry.htm&type=5&language=en_US)