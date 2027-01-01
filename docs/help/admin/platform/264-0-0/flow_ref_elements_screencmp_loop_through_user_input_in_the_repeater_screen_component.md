---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a5d5aea53e3fad79f1e77578c250fb4259adf9f047c171ef5b2515d00477d20
title: Create a Contact for Each Beneficiary on a Policy Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_screencmp_loop_through_user_input_in_the_repeater_screen_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_loop_through_user_input_in_the_repeater_screen_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0c8213d0fe23ba9984e12746cfd67c30272c7a9fe64e353fa42613f9008d860
description: Add a Repeater component to a screen, and then add child components to represent a beneficiary on a policy. Loop over the output Repeater component to create a collection of Contact records. Then use the collection to create a Contact record for each beneficiary.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Contact for Each Beneficiary on a Policy Example

Add a Repeater component to a screen, and then add child components to represent a beneficiary on a policy. Loop over the output Repeater component to create a collection of Contact records. Then use the collection to create a Contact record for each beneficiary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d142078e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142078e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142078e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

1. In Flow Builder, create a screen flow.
2. Create two text Choice resources with these values.
    
    - Child
    - Spouse
3. Add a Screen element to the flow with these values.
    
    - **Label**—Beneficiaries
    - **API Name**—Beneficiaries
4. Add a Repeater component to the Screen element.
5. In the API Name field, enter AddBeneficiary.
6. Add child components to the Repeater.
    
    1. Add a Text component with these values.
        
        - **Label**—First Name
        - **API Name**—First\_Name
        - **Require**—Selected
    2. Add a Text component with these values.
        
        - **Label**—Last Name
        - **API Name**—Last\_Name
        - **Require**—Selected
    3. Add a Date component with these values.
        
        - **Label**—Date of Birth
        - **API Name**—Date\_of\_Birth
        - **Require**—Selected
    4. Add a Checkbox component with these values.
        
        - **Label**—Subscriber
        - **API Name**—Subscriber
    5. Add a Picklist component with these values.
        
        - **Label**—Relationship to Subscriber
        - **API Name**—Relationship\_to\_Subscriber
        - **Choice**—The text Choice resources that you created in a previous step
        - **Set Component Visibility**—All Conditions are Met (AND) `{!AddBeneficiary.Subscriber} Equals {!$GlobalConstant.False}`
        
        This configuration specifies that the Picklist component appears only when the Checkbox component output is false.
    6. Click **Done**.
    
    ![repeater configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_screencmp_repeater_edit.png)