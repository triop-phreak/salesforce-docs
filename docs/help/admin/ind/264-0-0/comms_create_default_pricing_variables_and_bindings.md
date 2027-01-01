---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 175af03bea7c9830ae757deee88c3ceefda2a60fe151ce3d5986afb827ee4af1
title: Create Default Pricing Variables and Bindings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_default_pricing_variables_and_bindings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_default_pricing_variables_and_bindings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f2caf9ab2d1104c5c2220e3824120c3d310701856a45dfc9105a04657f84a86
description: This job creates default pricing variables and bindings in a fresh installation or an upgraded org.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Default Pricing Variables and Bindings

This job creates default pricing variables and bindings in a fresh installation or an upgraded org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266404e32">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266404e38">
            <p style="margin-bottom:0;">Summer '17 and later releases</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d266404e32 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="Summer '17 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d266404e38 ">
            <p style="margin-bottom:0;"><span class="apiname">createDefaultPricingVariablesAndBindings</span> in
              <span class="apiname">EPCPostInstallService</span>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d266404e32 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="Summer '17 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d266404e38 ">
            <p style="margin-bottom:0;">CMT Administration tab</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d266404e32 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="Summer '17 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d266404e38 ">
            <p style="margin-bottom:0;">This job may disrupt order capture in a live
              environment.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d266404e32 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="Summer '17 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d266404e38 ">
            <p style="margin-bottom:0;">Do not run the Create Default Pricing Variables and
              Bindings job In a live production environment when orders are being
              taken.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d266404e32 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="Summer '17 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d266404e38 ">
            <ul>
              <li>
                <p>After installing ​Salesforce Industries
                  Communications, Media, and Energy for the first
                  time.</p>
              </li>

              <li>
                <p>After upgrading ​Salesforce Industries
                  Communications, Media, and Energy.</p>
              </li>

              <li>
                <p>If pricing variables are modified and you encounter a
                  problem.</p>
              </li>

              <li>
                <p>To restore default pricing variables and bindings.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d266404e32 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="Summer '17 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d266404e38 ">
            <p>In ​Salesforce Industries
              Communications, Media, and Energy Winter '18, when loyalty
              pricing is enabled, this job updates the loyalty pricing
              variable.</p>
            <p style="margin-bottom:0;">If loyalty pricing is disabled,
              this job does not update the loyalty pricing variable.</p>
          </td>

        </tr>
      </tbody>
    </table>