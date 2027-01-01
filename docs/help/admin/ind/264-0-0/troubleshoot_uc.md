---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b5ea42a09fd8a8df8b7eeab5b87531b5aa79bd7e334a4678bfb5733b4646681
title: Troubleshoot Unified Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/troubleshoot_uc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.troubleshoot_uc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5d348fd21d0bf8e0e11e76bafdb19f087f9648c470d7a1bee3fd0b400cba9d4
description: Resolve common access, visibility, and performance issues in Unified Catalog.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Troubleshoot Unified Catalog

Resolve common access, visibility, and performance issues in Unified Catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8220e60">Issue</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8220e63">Cause</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8220e66">Resolution</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e60 ">External users can’t see products or services in Unified Catalog.</td>

          <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e63 ">The required objects don’t have public read-only external access.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e66 ">
            <p>In Sharing Settings, set <strong class="uicontrol">Default External Access</strong> to
              <strong class="uicontrol">Public Read Only</strong> for these objects:
            </p><a name="troubleshoot_uc__ul_wzr_rjj_1gc"><!-- --></a>
            <ul id="troubleshoot_uc__ul_wzr_rjj_1gc">
              <li>
                <p>Product</p>
              </li>

              <li>
                <p>Catalog</p>
              </li>

              <li>
                <p>Product Configuration Flow</p>
              </li>

              <li>
                <p>Product Configuration Flow Parameter</p>
              </li>

              <li>
                <p>Product Component Group</p>
              </li>

              <li>
                <p>Product Component Group Override</p>
              </li>

              <li>
                <p>Product Related Component Override</p>
              </li>

            </ul>
            <p style="margin-bottom:0;">If your service processes use Omniscripts or Integration Procedures, also set
              <strong class="uicontrol">Default External Access</strong> to <strong class="uicontrol">Public Read
                Only</strong> for the Omni Process object.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e60 ">Experience Cloud users can’t access fields required by service processes.</td>

          <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e63 ">The users don’t have field-level access to the <samp class="parmname">Case Source</samp>
            field on the Case object or the <samp class="parmname">Used for</samp> field on the Product
            object.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e66 ">Grant the appropriate Experience Cloud user profiles access to the
            <samp class="parmname">Case Source</samp> field on the Case object and the <samp class="parmname">Used
              for</samp> field on the Product object.
          </td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e60 ">Admins or Experience Cloud users can’t access Unified Catalog features.</td>

          <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e63 ">The users don’t have the required Unified Catalog permission set group.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e66 ">
            <p>Assign the <code>UnifiedCatalogAdminPsl</code> permission set group to
              admins.</p>
            <p style="margin-bottom:0;">Assign the <code>UnifiedCatalogCommunityUserPsl</code> permission
              set group to Experience Cloud users.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e60 ">Using the <samp class="parmname">Attribute Label</samp> and <samp class="parmname">Attribute Data
              Type</samp> fields on the Service Catalog Request Extended Attribute Value
            object in report filters or sorting can slow query performance.</td>

          <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e63 ">Although both fields are available in reports, they’re derived fields that the
            database doesn’t store.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e66 ">Avoid using these fields to filter or sort reports.</td>

        </tr>
      </tbody>
    </table>