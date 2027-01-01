---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1550d5877db64c3a65f082141a7b698aeea5765cec305a8fe457ff575f437db0
title: Understand and Customize the Medication Therapy Review Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_medication_therapy_management_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_medication_therapy_management_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a5323252ff094c6cbef96c98b13f065d4d87f34e40a0afeb8f1ba54c361d4fa
description: The built-in Start Medication Therapy Review flow helps streamline the initiation process of comprehensive and targeted medication reviews by determining the patient’s cognitive status based on their health conditions.
products:
  - Health
release: "264"
---
# Understand and Customize the Medication Therapy Review Flow

The built-in Start Medication Therapy Review flow helps streamline the initiation process of comprehensive and targeted medication reviews by determining the patient’s cognitive status based on their health conditions.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44770e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44770e66 ">To customize the flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44770e66 ">Medication Therapy Review for Medication Management permission set</td>

          </tr>
        </tbody>
      </table>

Using the flow, your pharmacists can:

- View the list of health conditions causing a patient’s cognitive impairment
- Provide details of the patient’s surrogate decision maker
- Indicate if the patient is at a long-term care facility during the review
- Specify the review type for a targeted medication review

With all these details handy, pharmacists can focus on the review of the patient’s medications and medical concerns. Provide additional flexibility for your pharmacists by customizing the flow depending on your business needs.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Go to the Start Medication Therapy Review flow.
3. Update the elements and attributes, as necessary.
4. Save your changes.
    
    Now, when your pharmacists start a medication therapy review from the Patient Medication Manager Lightning component, the updated flow is triggered instead of the built-in flow.