---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20a87d4c146ce857b2b3bda705efef2186ce0820869a28a052915b8070d27624
title: Remove Legacy Metadata from a Data 360 Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_remove_legacy_metadata_in_data360_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_remove_legacy_metadata_in_data360_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d56180432368fee21ddf319b9dc147b7ae170d6cdf4d129f85f06c02137f065
description: Data 360 sandboxes configured before August 2024 may contain legacy metadata. Use the cleanup process to remove legacy metadata from the sandbox.
products:
  - Data 360
release: "264"
---
# Remove Legacy Metadata from a Data 360 Sandbox

Data 360 sandboxes configured before August 2024 may contain legacy metadata. Use the cleanup process to remove legacy metadata from the sandbox.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d208631e69">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208631e69 ">To remove legacy metadata from a Data 360 sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208631e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In your sandbox org, select **Data Cloud Setup**.
2. On the Clean up and Reset page, click **Approve and Complete Setup** .
3. Review the list of metadata components scheduled for deletion. For a detailed list, click **Review Deletion Details**.
4. To complete the deletion process, click **I Approve Data Deletion**.