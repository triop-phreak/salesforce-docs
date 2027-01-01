---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 759026216866042687bdb7902d04ac440ad39978bbdff299b4e0b29e965b43e9
title: Configure Static to Dynamic Status Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_create_status_action_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_create_status_action_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b13b466a7221174f87360ab8d328cdf98f2e20ad9797f9dc9b6e339114d1391a
description: Map predefined static values for the status of a claim coverage payment detail record to dynamic values based on your organization’s needs. Make sure that you map at least one dynamic value for each static value.
products:
  - Insurance
release: "264"
---
# Configure Static to Dynamic Status Mapping

Map predefined static values for the status of a claim coverage payment detail record to dynamic values based on your organization’s needs. Make sure that you map at least one dynamic value for each static value.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43469e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d43469e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Insurance Claim Services, and then select **Configure Picklist Mapping**.
2. Click **New Picklist Mapping**.
3. Select a Static Value.
4. Click **Next**.
5. In the Dynamic Value , select one or more dynamic statuses to associate with the selected static value.
6. Move the desired values from Available to Selected by using the arrow buttons.
7. Click **Next**.
8. If you select multiple dynamic values, select one to be the default. The first one selected is chosen by default.
9. Save your changes.