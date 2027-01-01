---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dbe54a00d99fe738510a86043040c2a211dd04e9cecf17c7331fe5ea9cd227f
title: Configure a Lightning Web Component Action on a Visit Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_example_lwc_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_example_lwc_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43d1c2e76fbe489b6417e978f5fd4c2d0b67e94ed8f6d34708554ed08cda8746
description: Configure a Standard Action that opens a Lightning Web Component from the Visit record page for direct access to custom functionality from a visit.
products:
  - Life Sciences
release: "264"
---
# Configure a Lightning Web Component Action on a Visit Record Page

Configure a Standard Action that opens a Lightning Web Component from the Visit record page for direct access to custom functionality from a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d218929e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d218929e66 ">To configure actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d218929e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, open **Object Manager**, select **Visit**, click **Buttons, Links, and Actions**, and click **New Action**.
2. Enter values in these fields.
    
     
    | Field | Value |
    | --- | --- |
    | Action Type | Lightning Web Component |
    | Lightning Web Component | Select the component to show. |
    | Label | Enter an appropriate label. |
    | Name | Enter an appropriate name. |
3. Open the Visit page layout, select **Salesforce Mobile and Lightning Experience Actions**, and drag the new action into that section.
4. Generate a new metadata cache.

Tapping the action on the Visit record page takes you to the Lightning Web Component you selected.