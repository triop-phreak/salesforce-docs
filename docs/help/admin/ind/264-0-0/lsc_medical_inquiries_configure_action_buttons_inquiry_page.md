---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 989f948687a67562419408fbb7c7def565ae78cdc98a0a10a1d82d226dc6b3af
title: Configure Action Buttons on the Inquiry Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_configure_action_buttons_inquiry_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_configure_action_buttons_inquiry_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66961f2e4cd7f5742059638d96b9f70d0afce45d2e6b0a737f719468a5ae04f5
description: Streamline medical inquiry management by customizing the standard New and Edit buttons on the Inquiry record page. Override the actions with a multi-object Lightning component so your users can manage fields from both the parent Case and child Inquiry records within a single, unified flow.
products:
  - Life Sciences
release: "264"
---
# Configure Action Buttons on the Inquiry Record Page

Streamline medical inquiry management by customizing the standard New and Edit buttons on the Inquiry record page. Override the actions with a multi-object Lightning component so your users can manage fields from both the parent Case and child Inquiry records within a single, unified flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d209274e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209274e66 ">To configure action buttons:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209274e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If users have Delete access to the Inquiry object, they can use Edit and Delete actions on both the iPad and Web for an Inquiry record in Draft status. To add the Delete action to the Inquiry page, go to Lightning App Builder in Setup. Select the Lightning record page for the relevant profile and record type, and click **Edit**. Select the Highlights Panel, and then click **Add Action**. Search for the **Delete** standard action, click **Done** to add it to the page, and save your changes.

This setup overrides the standard New and Edit buttons on the Inquiry record page to provide a unified interface for handling medical inquiries in an efficient and timely manner.

- The lsc4ce:MultiEntityCreateOverride component helps users create both the Case and Inquiry records from one page.
- The lsc4ce:MultiEntityEditOverride component helps users update both records in one place.

1. From Setup, open the Object Manager, and go to the Inquiry object.
2. Click **Buttons, Links, and Actions**.
3. For the New label, click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/actions_button.png), and then click **Edit**.
4. Under Lightning Experience Override, select **Lightning component**, and then select **lsc4ce: MultiEntityCreateOverride**.
5. If the Inquiry object has multiple record types, select **Skip record type selection page**.
6. Save your changes.
7. On the Buttons, Links, and Actions page, for the Edit label, click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/actions_button.png), and then click **Edit**.
8. Under Lightning Experience Override, select **Lightning component**, and then select **lsc4ce:MultiEntityEditOverride**.
9. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note This setup to override the button actions for Lightning Experience applies automatically to the Life Sciences Cloud mobile app. No additional configuration is required for mobile.

#### See Also

- [_Salesforce Help_: Create and Submit a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_inquiry.htm&type=5&language=en_US)
- [_Salesforce Help_: Review and Respond to a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_respond_inquiry.htm&type=5&language=en_US)