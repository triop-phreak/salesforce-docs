---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3a6206edc7efde195baf9cf0483333173e14c3bdc288eb42cd899df5859b193
title: Set Up the Inquiry Record Page for Medical Inquiries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_set_inquiry_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_set_inquiry_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6d3ccffff94a91007cfcbf484ef9676c431b50724fc8b603814a96d218f9771
description: Add tabs and Lightning components to the Inquiry record page so that your sales representatives can easily create and submit medical inquiry requests, and medical science liaisons can submit their response to the inquiry questions.
products:
  - Life Sciences
release: "264"
---
# Set Up the Inquiry Record Page for Medical Inquiries

Add tabs and Lightning components to the Inquiry record page so that your sales representatives can easily create and submit medical inquiry requests, and medical science liaisons can submit their response to the inquiry questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122956e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122956e66 ">To set up the Inquiry record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122956e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisite: Before you add an Inquiry Question Answer related list to the Inquiry page, [create a field set](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&type=5&language=en_US) for the Inquiry Question Answer object. Include fields such as Inquiry Question, Inquiry Question Answer ID, Response, Response Contact Point Record, and Response Date Time in your preferred order to define how they appear on the Inquiry Question Answer related list.

1. From Setup, go to Object Manager, and select **Inquiry**.
2. Under Lightning Record Pages, select **LSC Inquiry**, and then click **Edit**.
3. Drag the LifeSciStagePathContainer component to an appropriate spot on the page.
4. Save your changes.
5. Replace the standard Details tab with a custom Details tab.
    
    The standard Details tab isn't supported on the iPad.
    
    1. In the builder, click anywhere in the Tabs section.
    2. In the Properties pane, click **Details**.
        
        The standard Details tab is added by default.
    3. In Tab Label, select the dropdown next to Details, scroll to the top of the list, and select **Custom**.
    4. In Custom Label, enter Details.
    5. Click **Done**.
6. Add a tab named Inquiry Question Answer.
7. Drag the Related List - Life Sciences component to the Inquiry Question Answer tab, and then set up these fields.
    - Object Name: InquiryQuestionAnswer
    - Field Set Name: Enter the API name of the Inquiry Question Answer field set that you created.
    - Label: Inquiry Question Answer
    - Icon Name: standard: work\_plan\_rule
    - Handler for update or delete: StandardUpdateDeleteHandler
    - Where Clause: InquiryQuestion.InquiryId = 'recordId'
    - Component name for the New action: StandardNewAction
    - Relationship Field API Name: Inquiry.InquiryQuestionId
    - View All Components: StandardViewAll
    - Show record count: true
8. Save your changes.
9. To view the timeline details for inquiries, drag the Timeline component to the page and configure the component details.
10. Click **Activation**.
11. Click **Assign as Org Default**, and select **Desktop and Phone**.
12. Click **Next** and save your changes.

After you're done setting up Lightning components and tabs, you can [configure action buttons](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_configure_action_buttons_inquiry_page.htm&type=5&language=en_US) on the Inquiry record page.

#### See Also

- [_Salesforce Help_: Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US)
- [_Salesforce Help_: Create and Submit a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_inquiry.htm&type=5&language=en_US)
- [_Salesforce Help_: Review and Respond to a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_respond_inquiry.htm&type=5&language=en_US)