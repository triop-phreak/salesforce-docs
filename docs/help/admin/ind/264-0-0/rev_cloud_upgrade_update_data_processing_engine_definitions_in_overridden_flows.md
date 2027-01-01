---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e41db648c87c3a7c5a773f668d2e9b3c2bd5aa2cddce7e711fbfe5cd2b36db37
title: Update Data Processing Engine Definitions in Overridden Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_update_data_processing_engine_definitions_in_overridden_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_update_data_processing_engine_definitions_in_overridden_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8dd007294254a81bfff5f79e7b96fa6599a98382f0df31d63dd32924fb8edb8
description: Starting Winter '27, we’ve updated the standard Usage Management Data Processing Engine (DPE) definitions to version v4. When your org is upgraded, Salesforce automatically updates the DPE definitions to the latest version (v4) and updates the standard Usage Management flows that use them. However, if you’ve overridden the standard Usage Management flows, those overrides still reference the previous DPE version. You must manually update any overridden flow and replace the DPE definitions with the v4 version before running Usage Summary generation. If you don’t update the overridden flows, consumption won’t be processed.
products:
  - Revenue Cloud
release: "264"
---
# Update Data Processing Engine Definitions in Overridden Flows

Starting Winter '27, we’ve updated the standard Usage Management Data Processing Engine (DPE) definitions to version v4. When your org is upgraded, Salesforce automatically updates the DPE definitions to the latest version (v4) and updates the standard Usage Management flows that use them. However, if you’ve overridden the standard Usage Management flows, those overrides still reference the previous DPE version. You must manually update any overridden flow and replace the DPE definitions with the v4 version before running Usage Summary generation. If you don’t update the overridden flows, consumption won’t be processed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96905e70">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96905e70 ">To clone a definition:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96905e70 ">
            <ul>
              <li>Customize Application</li>

              <li>Modify All Data</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

  
| Updated DPE definition | API Name | Flow to be updated |
| --- | --- | --- |
| Usage Summary DPE definition | Create\_Usage\_Summary\_v4 | Generate Usage Summary |
| Liable Summary DPE definition | Create\_Liable\_Summary\_v4 | Generate Liable Summary |

- **[Update Usage Flows](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_update_usage_flows.htm&release=264.0.0&type=5)**  
    Update or replace the elements that have the deprecated Data Processing Engine definitions with the elements that use the new Data Processing Engine definitions. The Generate Usage Summary flow uses the Create\_Usage\_Summary\_v3 DPE and the Generate Liable Summary flow uses the Create\_Liable\_Summary\_v3 DPE.