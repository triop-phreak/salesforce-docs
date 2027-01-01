---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3c6e5a66e9f01f81344e7e775c5148bb03e1454b38a61544a26f6f73952e2b5
title: "Example: Add the Flow to the Contact Record Page and Run the Flow"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/add_the_flow_to_the_record_detail_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.add_the_flow_to_the_record_detail_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 151096744cfd645d0c44bda3e2d3e1cfed70dba019caffcbf1d10b7fb1db62c5
description: To enter the step count for a contact from the contact’s record page, and pass the contact’s record ID to the flow from the same page, add a flow component to the Contact Record Page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Example: Add the Flow to the Contact Record Page and Run the Flow

To enter the step count for a contact from the contact’s record page, and pass the contact’s record ID to the flow from the same page, add a flow component to the Contact Record Page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32945e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32945e38 ">To modify a record page using the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32945e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Open the record page of a contact, and select **Related**.
2. From Setup, select **Edit Page**.
    
    ![Edit contact record page from Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/record_page_edit.png)
    
    The record page opens in Lightning App Builder.
3. From Components, drag Flow to an empty component on the page.
4. Configure the component.
    1. For Flow, search for and select **Calculate Discounted Gym Fees**.
5. Save and activate your changes.
6. To verify that the flow is added to the contact page, return to the Related tab of a contact record.
    
    ![Contact record page updated to show the flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/flow_on_contact_page.png)
7. To verify that the flow is triggered and updates the Gym Fees field on the record, in the flow, for Step Count, enter 51000.
    
    The Gym Fees field is populated with the discounted fees from the expression set’s output that’s returned to the flow.
    
    ![The custom field is updated with the expression set output that's returned to the flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/contact_record_field_update.png)