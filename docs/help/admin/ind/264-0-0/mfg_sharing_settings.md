---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f654888877a40c74678261c077cb737ab553a7245b1ecbea75c2be813ff571a
title: Organization-wide Default Sharing Settings for Manufacturing Cloud Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e985d3c5f9d6ebc6e0db7f1f7be27c16a1343a59b18a103019df7436d3306f16
description: Establish the default level of access to records of Manufacturing Cloud objects for internal and external users with organization-wide sharing settings. Organization-wide sharing settings establish the default level of access that users have to each others’ records. You can extend access to users beyond the organization-wide defaults by using sharing rules, role hierarchies, and manual sharing.
products:
  - Manufacturing
release: "264"
---
# Organization-wide Default Sharing Settings for Manufacturing Cloud Objects

Establish the default level of access to records of Manufacturing Cloud objects for internal and external users with organization-wide sharing settings. Organization-wide sharing settings establish the default level of access that users have to each others’ records. You can extend access to users beyond the organization-wide defaults by using sharing rules, role hierarchies, and manual sharing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Ensure you go through the resources on Sharing Settings before you configure the organization-wide sharing settings for Manufacturing Cloud objects. See [Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US).

Organization-wide defaults are the baseline level of access to each object. For most objects, organization-wide sharing settings can be set to Private, Public Read Only, or Public Read/Write.

Internal Access applies to users who work in your company. External Access applies to users such as customer or partner users who don't work for your company and use an Experience Cloud site to collaborate with your company.

Review the recommended level of access for internal and external users. You can modify the access based on your business structure and requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28688e82">Objects</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28688e85">Recommended Default Access</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">Account and Contract</td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read/Write</li>

                <li>External: Private</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">Contact </td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Controlled by Parent</li>

                <li>External: Controlled by Parent</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">Product</td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read/Write</li>

                <li>External: Public Read Only</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">Price Book</td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Use</li>

                <li>External: Use</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">Order</td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Controlled by Parent</li>

                <li>External: Controlled by Parent</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">Case</td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read/Write/Transfer</li>

                <li>External: Private</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">Lead</td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read/Write/Transfer</li>

                <li>External: Private</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">Opportunity</td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read Only</li>

                <li>External: Private</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">User</td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read Only</li>

                <li>External: Private</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">Asset</td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Controlled by Parent</li>

                <li>External: Controlled by Parent</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">
              <p>Objects for managing sales agreements</p>
              <p>Example objects:</p>
              <ul>
                <li>Sales Agreement</li>

                <li>Sales Agreement Product</li>

                <li>Sales Agreement Product Schedule</li>

              </ul>
            </td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read Only</li>

                <li>External: Private</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">
              <p>Objects for managing account manager targets</p>
              <p>Example objects:</p>
              <ul>
                <li>Account Manager Target</li>

                <li>Account Manager Target Distribution</li>

                <li>Account Manager Periodic Target Distribution</li>

              </ul>
            </td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Private</li>

                <li>External: Private</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">
              <p>Objects for managing advanced account forecasts</p>
              <p>Example objects:</p>
              <ul>
                <li>Advanced Account Forecast Fact</li>

                <li>Advanced Account Forecast Set Use</li>

                <li>Advanced Account Forecast Set</li>

              </ul>
            </td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read Only</li>

                <li>External: Private</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">
              <p>Objects for managing program-based business</p>
              <p>Example objects:</p>
              <ul>
                <li>Manufacturing Program</li>

                <li>Manufacturing Program Forecast Fact</li>

                <li>Manufacturing Program Variant Forecast Fact</li>

                <li>Manufacturing Program Component Forecast Fact</li>

              </ul>
            </td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read Only</li>

                <li>External: Private</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">
              <p>Objects for managing, scheduling, and performing visits</p>
              <p>Example objects:</p>
              <ul>
                <li>Visit</li>

                <li>Generic Visit Task</li>

                <li>Assessment Indicator Definition</li>

              </ul>
            </td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read/Write</li>

                <li>External: Public Read Only</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">
              <p>Objects for administering warranty terms and managing service standards</p>
              <p>Example objects:</p>
              <ul>
                <li>Warranty Term</li>

                <li>Code Set</li>

                <li>Product Warranty Term</li>

              </ul>
            </td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read Only</li>

                <li>External: Public Read Only</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">
              <p>Objects for capturing partner warranty claims</p>
              <p>Example objects:</p>
              <ul>
                <li>Claim</li>

                <li>Claim Item</li>

                <li>Claim Coverage</li>

                <li>Claim Coverage Payment Detail</li>

              </ul>
            </td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read Only</li>

                <li>External: Private</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">
              <p>Objects for capturing supplier, supplier recovery contract, and supplier recovery claim
                information</p>
              <p>Example objects:</p><a name="mfg_sharing_settings__ul_awn_4bg_jcc"><!-- --></a>
              <ul id="mfg_sharing_settings__ul_awn_4bg_jcc">
                <li>Supplier</li>

                <li>Supplier Product</li>

                <li>Contract</li>

                <li>Sales Contract Line</li>

                <li>Claim</li>

                <li>Claim Item</li>

                <li>Claim Coverage</li>

                <li>Claim Coverage Payment Detail</li>

              </ul>
            </td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 "><a name="mfg_sharing_settings__ul_hz2_pbg_jcc"><!-- --></a>
              <ul id="mfg_sharing_settings__ul_hz2_pbg_jcc">
                <li>Internal: Public Read Only</li>

                <li>External: Private</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">
              <p>Objects for managing and searching inventory information</p>
              <p>Example objects:</p>
              <ul>
                <li>Product Inventory Searchable Field</li>

                <li>Product Item</li>

                <li>Serialized Product</li>

                <li>Return Order</li>

                <li>Product Consumed</li>

              </ul>
            </td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read Only</li>

                <li>External: Public Read Only</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">
              <p>Objects for managing product service campaign</p>
              <p>Example objects:</p><a name="mfg_sharing_settings__ul_yrz_zbg_jcc"><!-- --></a>
              <ul id="mfg_sharing_settings__ul_yrz_zbg_jcc">
                <li>Product Service Campaign</li>

                <li>Product Service Campaign Item</li>

                <li>Work Order</li>

                <li>Work Order Line Item</li>

              </ul>
            </td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 "><a name="mfg_sharing_settings__ul_c2l_1cg_jcc"><!-- --></a>
              <ul id="mfg_sharing_settings__ul_c2l_1cg_jcc">
                <li>Internal: Public Read Only</li>

                <li>External: Private</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e82 ">
              <p>Objects for managing asset fleets</p>
              <p>Example objects:</p>
              <ul>
                <li>Fleet</li>

                <li>Fleet Asset</li>

                <li>Fleet Participant</li>

              </ul>
            </td>

            <td data-label="Recommended Default Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d28688e85 ">
              <ul>
                <li>Internal: Public Read Only</li>

                <li>External: Public Read Only</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>