---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 405ece5b3fb3ee43f885be67e895c108bd073fb0087cad751d55899828d97aa7
title: Clone and Activate the Care Benefit Verify Requests Data Processing Engine Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_reverification_clone_data_processing_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_reverification_clone_data_processing_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a6a2621b1d2d0d43ad51015fdbd22c72c43c07107ec836e74563400dc0d9840
description: Before your program leads can use the Initiate Benefit Reverification flow in your org, you must create a clone of the existing Data Processing Engine definition and activate it. The flow uses the cloned definition to copy care benefit verify request records for benefits reverification.
products:
  - Life Sciences
release: "264"
---
# Clone and Activate the Care Benefit Verify Requests Data Processing Engine Definition

Before your program leads can use the Initiate Benefit Reverification flow in your org, you must create a clone of the existing Data Processing Engine definition and activate it. The flow uses the cloned definition to copy care benefit verify request records for benefits reverification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Health Cloud or Life Sciences Cloud license. It's also available with these add-on licenses: Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, Einstein GPT Trust, Genie Data Platform Starter, and Einstein GPT Prompt Builder.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66241e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66241e66 ">To create and save data processing engines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66241e66 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User</p>
            </td>

          </tr>
        </tbody>
      </table>

To use Data Processing Engine, the Analytics Cloud Integration User profile must be available in your org.

1. From Setup, in the Quick Find box, enter Data Processing Engine, and then select **Data Processing Engine**.
2. Open the Clone Care Benefit Verify Requests definition.
3. Click **Save As**.
4. Leave the default Name and API Name, and then save your work.
    
    Don’t change the default Name and API Name. Changing these values prevents status notifications from being sent to the user.
5. Open and activate the definition you created.