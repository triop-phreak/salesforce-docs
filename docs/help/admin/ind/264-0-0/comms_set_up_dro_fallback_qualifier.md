---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1aaf0ed9dfc0438ad0e12ea6821d5ef1bc9a37caef9d14efaf7a62bd3f5d1a49
title: Set Up DRO Fallback Qualifier
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_dro_fallback_qualifier.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_dro_fallback_qualifier.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 775121ab4d2b1e53e220148ba330b1d696ba91e93c05dc96966cbfbb77e6793b
description: These steps show the implementation of the DRO Fallback Qualifier.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up DRO Fallback Qualifier

These steps show the implementation of the DRO Fallback Qualifier.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d246911e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246911e68 ">Permission required to Set Up DRO Fallback Qualifier:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246911e68 ">RevenueLifecycleManagementAddOn</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick find box, enter Interface Implementation, and then select **DROReplacementHandler**.
2. Select the **FallbackOdinHandlers** when DROQualifier fails the criteria, either by selecting or customizing the implementations as shown here:
    
    ![DRO Fallback](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/drofallback.png)