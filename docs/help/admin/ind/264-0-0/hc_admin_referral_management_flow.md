---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d918e0500d4542e92dfb7b2aff278cdf9d996e1abdd7520219d84ed6dff434af
title: Configure the Create Referral Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed0869e6536728f055aa29a4b400448a4c8816a948d3f910fc2aafb4e2bc60bb
description: Use Flow Builder to automate your referral creation process. With the Create Referral Flow, your users provide relevant patient, provider, and facility details, and the flow creates related referral records for them. Add the Create Referral flow to the patient account record page and the Clinical Service Request detail page. The flow is also available as a quick action for provider search results.
products:
  - Health
release: "264"
---
# Configure the Create Referral Flow

Use Flow Builder to automate your referral creation process. With the Create Referral Flow, your users provide relevant patient, provider, and facility details, and the flow creates related referral records for them. Add the Create Referral flow to the patient account record page and the Clinical Service Request detail page. The flow is also available as a quick action for provider search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116711e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116711e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116711e66 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

The Create Referral flow creates clinical service requests, clinical service request details, and document links. The flow also creates or updates the related patient account record.

Prerequisite data for the flow includes provider records and code set bundles for referral reason codes. You can also select a patient's member plans, conditions, and diagnoses if this data already exists for the patient.

If your referral management process requires different steps, add or remove elements from the Create Referral flow. Health Cloud supports only one active version of the Create Referral flow.

1. From Setup, enter Flows in the Quick Find box, select **Flows**, and then click **Create Referral.**
    
    The elements for a basic create referral flow appear in the builder.
2. Review the flow’s elements and attributes. Update the elements only if you want to customize the flow further. If you do, follow steps 3-7. Otherwise, skip to step 8.
3. Click **Save As New Flow**.
4. Enter a label, API name, and description for the clone, and then click **Save**.
5. Drag any additional elements you want to use onto the canvas.
6. Select each of the flow elements and configure the screen properties to suit your business requirements.
7. Save and activate your flow.
8. From the patient account record page, add a quick action that triggers the Create Referral flow. Optionally, add the quick action to the Clinical Service Request detail page.
    
    You can add a quick action for the flow by creating a new action (with action type of Flow) from the Buttons, Links, and Actions page in the relevant object, and then adding it to the Salesforce Mobile and Lightning Experience Actions section of the page layout for the object. If you're using Action Launcher, you can include the quick action in an Action Launcher Deployment record.
    
    If you use the Crisis Support Center Management app, you can add the Create Referral action to the Bed Search component.
    
    When users create a referral from a page with patient or provider information, the flow prepopulates with that information.

#### See Also

- [_Salesforce Help_: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [_Salesforce Help_: Create Object-Specific Quick Actions](https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&type=5&language=en_US)