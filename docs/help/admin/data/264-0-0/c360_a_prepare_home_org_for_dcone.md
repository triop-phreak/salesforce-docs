---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c631d3dd46f7283f1b11da9c13561e5cba89e8dbcefe28321a818f565b5d167
title: Convert a Data Cloud Home Org to a Data Cloud One Companion Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_prepare_home_org_for_dcone.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_home_org_for_dcone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2767a2899344dc1ebf605fd26c37062bcb29fe27a3d926c3bff304e9a7e0347
description: To convert a home org into a companion org, first remove all Data Cloud data from your org, then connect it as a companion org to a different Data Cloud instance. You can’t convert an org that has Data Cloud enabled.
products:
  - Data 360
release: "264"
---
# Convert a Data Cloud Home Org to a Data Cloud One Companion Org

To convert a home org into a companion org, first remove all Data Cloud data from your org, then connect it as a companion org to a different Data Cloud instance. You can’t convert an org that has Data Cloud enabled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d170413e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170413e66 ">To access Data Cloud Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170413e66 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Delete or update processes that rely on Data Cloud data.
    
    Processes and features that aren’t updated break when Data Cloud is turned off.
2. Contact your account executive to exchange your Data Cloud home org license for a Data Cloud One companion org license.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note After replacing your Data Cloud home org license, you can't access Data Cloud data, metadata, configurations and data spaces, though they remain in your org for a grace period of 120 days. To connect an org as a Data Cloud One companion org, delete all metadata, data, and data spaces.
3. Follow the [Data 360 cleanup](https://help.salesforce.com/s/articleView?id=data.c360_a_lifecycle_management_cleanup.htm&language=en_US) process to delete all Data Cloud data from your org.

After your Data Cloud instance and its data have been removed, initiate the connection from a home org to connect it as a companion org.