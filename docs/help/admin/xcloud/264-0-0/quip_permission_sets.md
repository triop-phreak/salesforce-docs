---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2899f7402085936e113fe31655d0a161f9d37b7183eff53748ad41838dabeeed
title: Learn About Quip Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4f48144e29a7d83c5f7aa04025daf697a0ac2ca2266db62a8d3c8a8cdc966c9
description: Quip Advanced and Quip for Customer 360 enable permissions from two different permission sets.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Learn About Quip Permissions

Quip Advanced and Quip for Customer 360 enable permissions from two different permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr></tbody></table>

## Quip Permission Set

The Quip permission set enables the following permissions by default. Salesforce live apps still work in Quip even if these permissions are disabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31396e63">User Permission</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31396e66">What It Enables</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d31396e63 ">Files Connect Cloud</td>

            <td data-label="What It Enables" class="slds-cell-wrap" style="vertical-align:top;" headers="d31396e66 ">Access to cloud-based external content sources and search and share files from Quip.
              Users can work with connected Salesforce report data in spreadsheets, collaborate with
              discussion threads, and seamlessly share documents and folders within Salesforce
              records.</td>

          </tr>
          <tr class="">
            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d31396e63 ">Run Reports</td>

            <td data-label="What It Enables" class="slds-cell-wrap" style="vertical-align:top;" headers="d31396e66 ">Optional. Lets users see reports in Lightning Experience. Users can still add
              Salesforce reports to documents from Quip even if this permission is disabled.</td>

          </tr>
          <tr class="">
            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d31396e63 ">Export Reports</td>

            <td data-label="What It Enables" class="slds-cell-wrap" style="vertical-align:top;" headers="d31396e66 ">Optional. Lets users see and export reports to a document from Lightning Experience.
              Users can still add Salesforce reports to documents from Quip even if this permission is
              disabled.</td>

          </tr>
          <tr class="">
            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d31396e63 ">Quip Metrics</td>

            <td data-label="What It Enables" class="slds-cell-wrap" style="vertical-align:top;" headers="d31396e66 ">
              <p>Access to metrics on engagement with embedded and linked documents. Users assigned the
                Quip Metrics user permission can see all linked document titles, regardless of their
                individual access to them. After you turn on Quip engagement metrics, you can’t manually
                turn them off.</p>
              <p style="margin-bottom:0;">This user permission isn’t enabled by default in the Quip permission set.
                You must manually enable it. To add this user permission to a permission set, go to System
                Permissions, and click <strong class="uicontrol">Enable</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d31396e63 ">Quip User Engagement Metrics</td>

            <td data-label="What It Enables" class="slds-cell-wrap" style="vertical-align:top;" headers="d31396e66 ">
              <p>Access to metrics on user engagement with embedded and linked documents. Users
                assigned the Quip User Engagement Metrics user permission can see all linked document
                titles, regardless of their individual access to them. They can also see which users are
                interacting with documents associated with Salesforce records. After you turn on Quip
                engagement metrics, you can’t manually turn them off.</p>
              <p style="margin-bottom:0;">This user permission isn’t enabled
                by default. To add this user permission to a permission set, go to System Permissions.
                Enable the Quip Metrics user permission, and then enable Quip User Engagement
                Metrics.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Allow Quip Integration Object Access Permission Set

Automatically update Salesforce data in Quip. Don’t assign to users.

 
| User Permission | What It Enables |
| --- | --- |
| Quip Integration Access | Gives the Quip Integration Access user Read and View All Records permissions on Salesforce objects. Allows for admin control over access to objects. Don’t assign to users. |