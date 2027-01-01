---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c7145de12ed5f2a7e5e337866f0064281022bd1f6d8d87dd9cc71e5fef4f0b4
title: Configure Action Buttons on the Account Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_configure_action_buttons_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_configure_action_buttons_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8654069433e2fb88071264d74838f52ca643441e9b1d0b90e19fd7cc3bdc4788
description: Let users create medical inquiries directly from the Account record page rather than navigating to the Inquiry page or tab. Add a button on the Account record page and make it easier for the sales representatives to get a better context of the healthcare professional while creating the inquiry. This configuration allows a one-click creation of both the parent Case and the child Inquiry.
products:
  - Life Sciences
release: "264"
---
# Configure Action Buttons on the Account Record Page

Let users create medical inquiries directly from the Account record page rather than navigating to the Inquiry page or tab. Add a button on the Account record page and make it easier for the sales representatives to get a better context of the healthcare professional while creating the inquiry. This configuration allows a one-click creation of both the parent Case and the child Inquiry.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124269e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124269e66 ">To configure action buttons:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124269e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, open the Object Manager, and go to the Account object.
2. Click **Buttons, Links, and Actions**.
3. Create a Lightning component action button to manage multiple objects.
    1. Click **New Action**.
    2. For Action Type, select **Lightning Component**, and then select **lsc4ce:CreateNewInquiry** as the Lightning component.
    3. Enter a label, name, and description for the action. We recommend naming the action button New Inquiry.
    4. Save your changes.
4. Add the action to the page layout.
    1. From Setup, open the Object Manager, and go to the Account object.
    2. Go to Page Layouts, and select the appropriate layout for the Account record page. For example, the layout used for your healthcare professional accounts.
    3. Click **Edit**, and select **Mobile and Lightning Experience Actions**.
    4. Drag the New Inquiry action to the Salesforce Mobile and Lightning Experience Actions section.
    5. Save your changes.

Depending on your business needs, you can also add a New Inquiry action button to the Visit record page using these steps. This configuration helps your users to create an inquiry directly from the Visit record page.

#### See Also

- [_Salesforce Help_: Create and Submit a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_inquiry.htm&type=5&language=en_US)
- [_Salesforce Help_: Review and Respond to a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_respond_inquiry.htm&type=5&language=en_US)