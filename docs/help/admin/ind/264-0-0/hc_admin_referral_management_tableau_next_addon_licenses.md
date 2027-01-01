---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6f39e5790c47fb4e9823af349c1fcb07677669f1857fd96802c6339c1f2ff79
title: Turn On Required Add-On Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_tableau_next_addon_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_addon_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e507a5ca8cf75b34e53ed86b6c6ce97e1b1617e5e60430657fe4ba71de8dfca
description: To provide the entitlements the Tableau Next dashboard depends on, turn on the required Data Cloud, Tableau Next, and Health Cloud add-on licenses in your org.
products:
  - Health
release: "264"
---
# Turn On Required Add-On Licenses

To provide the entitlements the Tableau Next dashboard depends on, turn on the required Data Cloud, Tableau Next, and Health Cloud add-on licenses in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d148603e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e66 ">To manage add-on and permission set licenses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e66 ">System Administrator profile (or a permission set with the Manage Users user
              permission)</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Company Information, and then select **Company Information**.
2. Confirm that the add-ons, platforms, and permission set licenses listed in this table are turned on for your org.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:18.181818181818183%">
              <col style="width:27.27272727272727%">
              <col style="width:27.27272727272727%">
              <col style="width:27.27272727272727%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d148603e123">License Bundle</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d148603e126">Add-On</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d148603e129">Platform</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d148603e132">Permission Set License</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="License Bundle" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d148603e123 ">Data Cloud</td>

                <td data-label="Add-On" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e126 ">DataStorage500MB</td>

                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">CdpDataSpaces</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Add-On" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e126 ">DataCloudGranularAccessControl</td>

                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">&nbsp;</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Add-On" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e126 ">CdpSegmentsActivationsCard</td>

                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">&nbsp;</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Add-On" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e126 ">DataCloudDynamicDataMasking</td>

                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">&nbsp;</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="License Bundle" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d148603e123 ">Tableau Next</td>

                <td data-label="Add-On" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e126 ">EinsteinGPTCopilotAddOn</td>

                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">TableauNextSelfServiceEnablement</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">Tableau Next Consumer</td>

              </tr>
              <tr class="">
                <td data-label="Add-On" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e126 ">TableauEinsteinAddOn</td>

                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">TableauNextUnmeteredPlatform</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">Tableau Next Creator</td>

              </tr>
              <tr class="">
                <td data-label="Add-On" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e126 ">TableauEinsteinIncludedAppAddon</td>

                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">&nbsp;</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">Tableau Einstein Included App</td>

              </tr>
              <tr class="">
                <td data-label="Add-On" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e126 ">TableauNextPersonalOrgAddOn</td>

                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">&nbsp;</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Add-On" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e126 ">TableauNextStandardViewerAddOn</td>

                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">&nbsp;</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="License Bundle" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d148603e123 ">Health Cloud</td>

                <td data-label="Add-On" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d148603e126 ">HealthCloudAddOn</td>

                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">HealthCloud</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">Health Cloud</td>

              </tr>
              <tr class="">
                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">HealthCloudContactCenter</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">Health Cloud Platform</td>

              </tr>
              <tr class="">
                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">HealthCloudFinancialData</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">Health Cloud Provider Search</td>

              </tr>
              <tr class="">
                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">HealthCloudProviderSearch</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">Criteria-Based Search and Filter</td>

              </tr>
              <tr class="">
                <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e129 ">CriteriaBasedSearchAndFilter</td>

                <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d148603e132 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>