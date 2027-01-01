---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc420f103dad6a94343152189d51b9ca6d78b81a202b819951cdd819e3877c73
title: Configure Manageable Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_configure_manageable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_configure_manageable_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2edf8673527a3f2441b162049c4e6a0e60c645bb27fbcd379621fa5def6e840b
description: Configure the actions that an adjuster can take based on the payment status of a claim coverage payment detail record. Choose from standard actions, or add your own custom actions built with flows you create in your org. For example, enable the Edit, Pay, Delete, and Pay Ex Gratia actions when the payment status is Draft. Some statuses have preconfigured default actions. For example, the Paid status has a default Cancel Payment action.
products:
  - Insurance
release: "264"
---
# Configure Manageable Actions

Configure the actions that an adjuster can take based on the payment status of a claim coverage payment detail record. Choose from standard actions, or add your own custom actions built with flows you create in your org. For example, enable the Edit, Pay, Delete, and Pay Ex Gratia actions when the payment status is Draft. Some statuses have preconfigured default actions. For example, the Paid status has a default Cancel Payment action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d161502e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d161502e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

Apart from the built-in standard actions, you can also map custom actions to a payment status. Create a screen flow to define the custom action that you want to map to a payment status.

1. From Setup, in the Quick Find box, enter Insurance Claim Services, and then select **Configure Picklist Mapping**.
2. For the static value Draft, click ![dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-global/_corporate/images/dropdown.png), and then select **Manage Actions**.
3. Select and move the Edit (Standard), Delete (Standard), Pay (Standard), and Pay Ex Gratia (Standard) actions from the Available list to the Selected list.
    
    ![Info](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Info You can also select screen flows that you built for custom actions. While built-in (managed) flows in your org also appear in the Available list, you can't map them as custom actions for a payment status. To use a built-in flow, clone it and map the cloned flow to the desired payment status actions.
4. Save your changes.
5. Similarly map required actions for the other status values.

Actions for a status appear only if the status is mapped to a dynamic value. See [Configure Static to Dynamic Status Mapping](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_create_status_action_mapping.htm&release=264.0.0&type=5 "Map predefined static values for the status of a claim coverage payment detail record to dynamic values based on your organization’s needs. Make sure that you map at least one dynamic value for each static value.").