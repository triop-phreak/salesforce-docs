---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92e1914bd476494119e0b7c80dc31a111c63edf07efcaf2b489aca6f6b072349
title: Key Components for Updating Salesforce Records During Order Fulfillment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_key_components_for_updating_salesforce_records_during_orderfulfillment_233484.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_key_components_for_updating_salesforce_records_during_orderfulfillment_233484.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edc4966e0ea56a9622ebb27f2bd22a0962ecb531a7fd1db8912c859c3e551e4d
description: Key components for updating records during order fulfillment include Vlocity DataRaptors, Vlocity Integration Procedures, and Apex. Integration procedures and Apex classes create a mechanism to leverage your requirements to update any field on any record.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Key Components for Updating Salesforce Records During Order Fulfillment

Key components for updating records during order fulfillment include Vlocity DataRaptors, Vlocity Integration Procedures, and Apex. Integration procedures and Apex classes create a mechanism to leverage your requirements to update any field on any record.

The following table lists the key components for updating Salesforce records during order fulfillment:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Key Components">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17011e44">
              <p style="margin-bottom:0;">Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17011e50">
              <p style="margin-bottom:0;">Artifact</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17011e56">
              <p style="margin-bottom:0;">Case-Specific</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17011e62">
              <p style="margin-bottom:0;">Notes</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e44 ">
              <p style="margin-bottom:0;">Vlocity XOM Auto-task</p>
            </td>

            <td data-label="Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e50 ">
              <p style="margin-bottom:0;">&lt;your XOM task&gt;</p>
            </td>

            <td data-label="Case-Specific" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e56 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e62 ">
              <p style="margin-bottom:0;">To perform any type of automated processes during order fulfillment,
                you need to have an auto-task. The auto-task orchestrates the process of
                updating Salesforce records. This is a case-specific component and is
                created based on the process you want to build. Your auto-task will have a
                reference to a Dataraptor to invoke.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e44 ">
              <p style="margin-bottom:0;">Auto-task Item Implementation</p>
            </td>

            <td data-label="Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e50 ">
              <p style="margin-bottom:0;">InvokeDRUpsert</p>
            </td>

            <td data-label="Case-Specific" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e56 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e62 ">
              <p style="margin-bottom:0;">Following the Vlocity XOM data model, this record enables you to
                specify the Apex class to invoke to execute an auto-task. The same item
                implementation supports all scenarios.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e44 ">
              <p style="margin-bottom:0;">Auto-task Apex Class</p>
            </td>

            <td data-label="Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e50 ">
              <p style="margin-bottom:0;">INWI_AutoTaskInvokeDR</p>
            </td>

            <td data-label="Case-Specific" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e56 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e62 ">
              <p style="margin-bottom:0;">Following the Vlocity XOM data model, this class defines the
                business logic to execute an auto-task. To update Salesforce records,
                Vlocity created a special class you can use to define what to update and
                how to update. The logic is not embedded in the class itself but is
                defined in a separate Integration Procedure and small DataRaptors to
                provide a higher level of flexibility and reusability.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e44 ">
              <p style="margin-bottom:0;">Vlocity Integration Procedure</p>
            </td>

            <td data-label="Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e50 ">
              <p style="margin-bottom:0;">AutoTaskInvokeDR</p>
            </td>

            <td data-label="Case-Specific" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e56 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e62 ">
              <p>This Integration Procedure is invoked by the Apex class. The
                procedure is case-agnostic:</p>
              <ol>
                <li>
                  <p>Collect key information to start the process.</p>
                </li>

                <li>
                  <p>Invoke a DataRaptor to make changes to a record of your
                    choice.</p>
                </li>

              </ol>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e44 ">
              <p style="margin-bottom:0;">Dataraptor to Collect Input Data</p>
            </td>

            <td data-label="Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e50 ">
              <p style="margin-bottom:0;">AutoTaskExtractObject</p>
            </td>

            <td data-label="Case-Specific" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e56 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e62 ">
              <p style="margin-bottom:0;">This Vlocity DataRaptor extracts some additional bits of information
                from Salesforce to make the process more generic. This includes
                fulfillment request line ID, fulfillment request ID, order ID, account ID,
                and other IDs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e44 ">
              <p style="margin-bottom:0;">Apex Class to Invoke Dataraptor</p>
            </td>

            <td data-label="Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e50 ">
              <p style="margin-bottom:0;">INWI_AutoTaskPostDR</p>
            </td>

            <td data-label="Case-Specific" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e56 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e62 ">
              <p style="margin-bottom:0;">Once process input is collected, this class triggers your
                case-specific DataRaptor. This component is also
                case-agnostic.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e44 ">
              <p style="margin-bottom:0;">Vlocity Dataraptor to Update Salesforce Record(s)</p>
            </td>

            <td data-label="Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e50 ">
              <p style="margin-bottom:0;">&lt;your load Dataraptor&gt;</p>
            </td>

            <td data-label="Case-Specific" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e56 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e62 ">
              <p style="margin-bottom:0;">This DataRaptor updates or upserts Salesforce records based on your
                requirements. You can specify which record to update and which values to
                set.</p>
            </td>

          </tr>
        </tbody>
      </table>