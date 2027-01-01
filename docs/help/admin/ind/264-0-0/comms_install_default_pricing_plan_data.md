---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd5a3cbebc037b1119496dd08d9846f4cd396552ec452b97ab573272c6f40db9
title: Install Default Pricing Plan Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_install_default_pricing_plan_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_install_default_pricing_plan_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6df29a50dda7a9031fd4e55595604dc57065eb236aa6279451d35aace14a562
description: This job installs the Vlocity default Pricing Plan DataPack.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Install Default Pricing Plan Data

This job installs the Vlocity default Pricing Plan DataPack.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181959e32">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181959e38">
            <p style="margin-bottom:0;">Winter '18 and later</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d181959e32 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="Winter '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d181959e38 ">
            <p style="margin-bottom:0;">None. Installs the VlocityDeploy Pricing Plan
              DataPack.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d181959e32 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="Winter '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d181959e38 ">
            <p style="margin-bottom:0;">CMT Administration tab</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d181959e32 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="Winter '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d181959e38 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d181959e32 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="Winter '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d181959e38 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d181959e32 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="Winter '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d181959e38 ">
            <ul>
              <li>
                <p>When you are ready to set up pricing plans.</p>
              </li>

              <li>
                <p>Typically, run once to obtain the default pricing plan data for
                  the first time. After you install the default, you can customize the
                  default plan for your deployment.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d181959e32 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="Winter '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d181959e38 ">
            <p>The Install Default Pricing Plan Data job does not
              overwrite all pricing plans, only the default pricing plan.</p>
            <p style="margin-bottom:0;">To restore the default pricing plan, delete your entire
              plan and then re-install the plan using this DataPack.</p>
          </td>

        </tr>
      </tbody>
    </table>