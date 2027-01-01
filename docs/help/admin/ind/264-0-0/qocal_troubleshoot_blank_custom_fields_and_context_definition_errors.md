---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9a7fe6b3dcd760b211094ef51138b18cafc07eb2ea05cd635a5d083a3a6280a
title: Troubleshoot Blank Custom Fields and Context Definition Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_troubleshoot_blank_custom_fields_and_context_definition_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_troubleshoot_blank_custom_fields_and_context_definition_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 066a576243edb35164a7b60cd333adc0ff5d9785db189a40f195c4ccaef1f320
description: If custom fields remain blank across Revenue Cloud features or you encounter context definition runtime errors, match your scenario to the symptoms in this table to identify the cause and resolution.
products:
  - Revenue Cloud
release: "264"
---
# Troubleshoot Blank Custom Fields and Context Definition Errors

If custom fields remain blank across Revenue Cloud features or you encounter context definition runtime errors, match your scenario to the symptoms in this table to identify the cause and resolution.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177642e38">Symptom</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177642e41">Cause</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177642e44">Resolution</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Symptom" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e38 ">Custom field populates on Order Item but remains blank on Asset State Period</td>

          <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e41 ">The Mapped Context Node field is populated on the parent Asset node, which prevents
            child node attributes from populating.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e44 ">Clear the Mapped Context Node field on the parent Asset node, then re-sync your context
            definition mappings.</td>

        </tr>
        <tr class="">
          <td data-label="Symptom" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e38 ">Deep Clone drops custom Quote Line Item field values</td>

          <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e41 ">Deep Clone copies only custom QuoteLineItem fields mapped in Sales Transaction context
            definition. </td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e44 ">
            <ul>
              <li>1. Extend Sales Transaction context definition. </li>

              <li>2. Create a custom attribute for each field on the QuoteLineItem node. </li>

              <li>3. Map each attribute to its corresponding custom QuoteLineItem field. </li>

              <li>4. Activate the extended context definition.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Symptom" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e38 ">Additional context fields fail to hydrate or load properly.</td>

          <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e41 ">The context definition was cloned instead of extended, required user permissions are
            missing, or the pricing procedure doesn’t point to the active extended definition.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e44 ">
            <ul>
              <li>1. Confirm you extended, and not cloned, the standard context definition. </li>

              <li>2. Verify that required Context Service and Revenue Cloud permission sets are assigned
                to the user. </li>

              <li>3. Confirm your active Pricing Procedure references the active extended context
                definition.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Symptom" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e38 ">Context definition record has both ClonedFrom and InheritedFrom populated</td>

          <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e41 ">Corrupted metadata state created when a context definition is both cloned and
            extended.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e44 ">Delete the affected context definition records and recreate the extension cleanly from
            the standard definition.</td>

        </tr>
        <tr class="">
          <td data-label="Symptom" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e38 ">Custom field is blank across a specific feature</td>

          <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e41 ">The field is mapped in the wrong context definition for the target feature. For
            example, mapped in Product Discovery context definition instead of the Sales Transaction
            context definition.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e44 ">Verify which context definition the feature uses, add the attribute and mapping to an
            extension of that definition, and activate it.</td>

        </tr>
        <tr class="">
          <td data-label="Symptom" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e38 ">Custom field is blank on a specific line item or child object</td>

          <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e41 ">The attribute is attached to the wrong node, for example, SalesTransactionItem instead
            of QuoteLineItem or exceeds the 3-level hierarchy depth limit.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e44 ">Move the attribute to the exact target node and ensure the node hierarchy doesn’t
            exceed 3 levels.</td>

        </tr>
        <tr class="">
          <td data-label="Symptom" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e38 ">Custom field is read-only or fails to update during inline editing or lifecycle
            actions</td>

          <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e41 ">The mapping direction is set to Input or Output only, rather than
            bidirectional.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e44 ">Change the mapping direction to Input and Output for features that require read and
            write access, such as Transaction Line Editor (TLE) inline editing and Amend, Renew, or
            Cancel workflows.</td>

        </tr>
        <tr class="">
          <td data-label="Symptom" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e38 ">Previously working custom fields stop populating after a release upgrade or
            edit</td>

          <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e41 ">The updated context definition version is inactive, not marked as the default mapping,
            or disconnected from the active Pricing Procedure.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d177642e44 ">
            <ul>
              <li>1. Open your extended context definition and verify the latest version is Active.</li>

              <li>2. On the Map Data tab, confirm the mapping is marked as Default.</li>

              <li>3. Verify the definition is linked to your active Pricing Procedure.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>