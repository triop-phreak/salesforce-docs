---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e3679c6527bcfc938802bd8e3896a7e0b529ae510e7ba47bf233d3e49484fc1
title: Create and Add the Drafts Benefits Reverification Email Agent Quick Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_add_generate_benefits_verification_email_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_generate_benefits_verification_email_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90eabb5ab4e0b7835b142bd310651c7abdd449c7377c7eda4a0fde48b5b8caa9
description: Create an agent quick action to draft and send emails to patients for benefits reverification, and add the action on the care benefit verify request record page.
products:
  - Life Sciences
release: "264"
---
# Create and Add the Drafts Benefits Reverification Email Agent Quick Action

Create an agent quick action to draft and send emails to patients for benefits reverification, and add the action on the care benefit verify request record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud licenses and Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d226513e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226513e68 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226513e68 ">
              <p style="margin-bottom:0;">Access Patient Support Programs using Einstein</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226513e68 ">To manage pharmacy benefits reverification requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226513e68 ">
              <p>Manage Pharmacy Benefits Verification</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Patient Support Programs as a Program Lead</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create an agent quick action on the Care Benefit Verify Request object.
    1. From Setup, in Object Manager, find and select **Care Benefit Verify Request**.
    2. Click **Button, Links, and Actions**, and then click **New Action**.
    3. Select **Agent Quick Action** as the action type.
    4. Enter Draft Benefits Reverification Email as the user utterance.
    5. Enter Draft Benefits Reverification Email as the label.
    6. Save your changes.
2. Add the Draft Benefits Reverification Email agent quick action to the care benefit verify request record page.
    1. From the App Launcher, find and select **Care Benefit Verify Requests**.
    2. Select a care benefit verify request record.
    3. From Setup, click **Edit Page**.
    4. On the Lighting App Builder page, select the Highlights Panel component, and then click **Add Action** from the properties panel.
        
        When you load the care benefit verify request record page layout for the first time, you must upgrade to dynamic actions by clicking Upgrade Now.
    5. In the Actions search field, find and select the **Draft Benefits Reverification Email** object-specific quick action, and then click **Add Filter**.
    6. Make sure that the Record Field filter type is selected.
    7. Select **Status** as the field, **Equal** as the operator, and **Pending** as the value, and then click **Done**.
    8. Click **Add Filter**.
    9. Select the **Advanced** filter type.
    10. In Field, click **Select**.
    11. On the Select Field window, from the dropdown, select **Record**, then select **Related Care Benefit Verify Request**, then select **Care Benefit Verify Request Name**, and then click **Done**.
    12. Select **Not Equal** as the operator and keep value as blank, and then click **Done**.
    13. For Show components when, select **All filters are true**, and then click **Done**.
    14. Save your changes, and activate the page.