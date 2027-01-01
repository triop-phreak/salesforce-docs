---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ab388f80d1386d161c51af5da78e8316dbcfc7a9f830397c888af17771b9815
title: Assign Permissions to Mobile Workers for Accessing GIS Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_native_gis_assign_mobileworker_perm_to_access_gismaps.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_assign_mobileworker_perm_to_access_gismaps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da3c5557747b5a4d856d654345b58f84b1a6380b41db064fc5e2cc3a6f1f80ac
description: Make sure that the following permissions are assigned to the mobile workers who must access GIS maps.
products:
  - Field Service
release: "264"
---
# Assign Permissions to Mobile Workers for Accessing GIS Maps

Make sure that the following permissions are assigned to the mobile workers who must access GIS maps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition with the Asset Service Lifecycle Management add-on license, or in <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136654e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136654e72 ">To assign permission sets and permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136654e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Add the **Field Service Mobile License** permission set to the mobile worker profile assigned to your mobile workers.
2. Ensure that the following system permissions are enabled: **API Enabled** and **Lightning SDK for Field Service Mobile**.
3. Turn on **Enable GIS Maps**.