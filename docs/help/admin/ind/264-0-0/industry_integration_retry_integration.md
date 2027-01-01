---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8ba67cc1c8c8a7ea52c24b8fefdd5b8aff278f1fa811909bd89ef6b98794922
title: Re-enable a Failed Integration Instance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industry_integration_retry_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industry_integration_retry_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6ef0cd994c7ed662b1443e1dcbc814d325c324bd31a00abab15998467aecb7a
description: Re-enable a failed instance of an integration.
products:
  - Industry Solutions
  - MuleSoft
release: "264"
---
# Re-enable a Failed Integration Instance

Re-enable a failed instance of an integration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2200e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2200e54 ">To re-enable a failed integration instance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2200e54 ">
              <p>Salesforce Administrator</p>
              <p>AND</p>
              <p style="margin-bottom:0;">MuleSoft Administrator</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **MuleSoft Direct**.
2. On the MuleSoft Direct Setup page, in the Available Integrations area, from the list of available integrations, expand the integration that has a failed instance.
3. In the App Instances area, from the list of failed integration instances, for the instance you want to re-enable, click down arrow, and then select **Retry**.