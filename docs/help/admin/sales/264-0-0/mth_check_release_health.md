---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32e9a3477c029b6fed1dc90209ac45bf5cccd802eb0e022c6bf7f8a24a392b6f
title: Check Your Release’s Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_check_release_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_check_release_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 287dc74a83c07c0b407785f9341e2108ae740e2db6aa4bdf7f29bef39e7cdeea
description: Trailmaker Release indicates whether a release is ready to publish or has issues that can prevent publishing.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Check Your Release’s Health

Trailmaker Release indicates whether a release is ready to publish or has issues that can prevent publishing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2902e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e63 ">This topic supports these enablement site roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e63 ">Release Managers</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e63 ">To create and manage releases with Trailmaker Release:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e63 ">Manage Releases</td>

          </tr>
        </tbody>
      </table>

The release page provides these indicators.

Blue banner

The release has no issues and is ready to publish.

Red banner

The release has these issues.

- Warnings, which don’t block you from publishing the release but indicate issues that are important to fix
- Errors, which block you from publishing the release

1. In Trailmaker Release, select a content collection from the dropdown menu.
2. On the content collection page menu, select **Unpublished Releases**.
3. Click the name of the release.
4. To view the detailed errors or warnings on the issues page, click the link in the banner message on the release page.
5. On the issues page, expand the list of errors and warnings for any module or trail in the release.