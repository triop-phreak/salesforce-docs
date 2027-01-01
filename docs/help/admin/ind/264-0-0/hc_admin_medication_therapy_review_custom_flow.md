---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 998036a49e36337c42e6477bfda5f4d2a0db3fb51787bfbb4e08d2a6854e322e
title: Set Up a Custom Flow for Medication Therapy Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_medication_therapy_review_custom_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_medication_therapy_review_custom_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19015503aaa273b25622781e7d1f5bdf6d0f0d827f946b34b86b228ecfb3afcb
description: Provide additional flexibility for your clinicians to start medication therapy review by using a custom flow instead of the built-in Start Medication Therapy Review flow. Depending on your business needs, you can set up a custom flow and associate it with the Patient Medication Manager lightning component.
products:
  - Health
release: "264"
---
# Set Up a Custom Flow for Medication Therapy Review

Provide additional flexibility for your clinicians to start medication therapy review by using a custom flow instead of the built-in Start Medication Therapy Review flow. Depending on your business needs, you can set up a custom flow and associate it with the Patient Medication Manager lightning component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91538e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91538e66 ">To associate the custom flow with the component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91538e66 ">Medication Therapy Review for Medication Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Design and create a flow to suit your clinician’s needs. To ensure your flow is compatible with the Patient Medication Manager lightning component, add an input variable called recordId or patientId for Person Account records.
3. Edit a person account's Lightning record page, and select the Patient Medication Manager component.
4. In the Properties pane, select the custom flow from the Medication Therapy Review Flow attribute list.

When your clinicians start a medication therapy review, the component triggers the custom flow instead of the built-in flow.