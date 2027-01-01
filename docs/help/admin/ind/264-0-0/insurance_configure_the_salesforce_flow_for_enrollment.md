---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faf8c3f7179fb475dc67aa34c0eb1d1b1f6bdad7ccf5b5632062f909d4c3ed59
title: Configure the Salesforce Flow for Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_the_salesforce_flow_for_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_salesforce_flow_for_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 967ab014727cd65102ca63185f59e1bd083eff3fbac02f4780d7072625b8f65f
description: Use this flow to enroll group census members and create insurance policies based on their plan selection in the group census member plan.
products:
  - Insurance
release: "264"
---
# Configure the Salesforce Flow for Enrollment

Use this flow to enroll group census members and create insurance policies based on their plan selection in the group census member plan.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note This task is only for configuring the enrollment flow with the Spring ’24 package. To configure this flow for the first time in an org with the Winter '24 managed package installed, contact your account team for help.

1. From Setup, in the Quick Find box enter Flows, then select **Flows**.
2. Click **Enrollment Flow**.
3. If the org doesn't have Person Accounts enabled, remove the **Create Account** Action element, and then add a **Create Contacts from Group Census Members** Action element below the **Get Rating Facts** action. Enter these details, and then click **Done**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238175e86">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238175e89">Value</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238175e92">Toggle to Include</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e86 ">
                  <strong class="uicontrol">Label</strong>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e89 ">
                  <kbd>Create Contact</kbd>
                </td>

                <td data-label="Toggle to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e92 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e86 ">
                  <strong class="uicontrol">API Name</strong>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e89 ">
                  <kbd>create_contacts</kbd>
                </td>

                <td data-label="Toggle to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e92 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e86 ">
                  <strong class="uicontrol">Description</strong>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e89 ">
                  <kbd>Invocable action to create contacts for the group census member family.</kbd>
                </td>

                <td data-label="Toggle to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e92 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d238175e86 d238175e89 d238175e92 ">Set Input Values for the Selected Action</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e86 ">
                  <strong class="uicontrol">Group Census Members</strong>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e89 ">
                  <kbd>{!get_cm_and_family}</kbd>
                </td>

                <td data-label="Toggle to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e92 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e86 ">
                  <strong class="uicontrol">Matching Keys List</strong>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e89 ">
                  <kbd>{!matchingKeysList}</kbd>
                </td>

                <td data-label="Toggle to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e92 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e86 ">
                  <strong class="uicontrol">Gender Field Name</strong>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e89 ">
                  <kbd>{!genderFieldName}</kbd>
                </td>

                <td data-label="Toggle to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d238175e92 ">✔️</td>

              </tr>
            </tbody>
          </table>
    
    ![Adding the Create Contacts from Group Census Members Action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/ins_new__enrollment_flow_spring.png)
4. Click **Save As**. Enter a **Flow Label**, **Flow API Name**, and **Description**.
5. Save and activate the flow.
6. Add this flow to the Batch Management configured for large group enrollment.