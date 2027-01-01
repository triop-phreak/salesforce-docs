---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2becdd912799f1b70595f013681b2146753864454cc74dbfe184bbef95a0f537
title: Accept Data Share Request in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_accept_data_share_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_accept_data_share_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea3a0dc91c176fb98d550b96d2e2d90dc67cf7f0d51b35ece82b0762c1a06cfd
description: To share data between Data 360 orgs, target orgs must accept the share requests from the source org.
products:
  - Data 360
release: "264"
---
# Accept Data Share Request in Data 360

To share data between Data 360 orgs, target orgs must accept the share requests from the source org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d220076e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d220076e61 ">To accept the share requests from the source org</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220076e61 ">System admin profile</td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, click **Notifications**.
2. To receive data shares from the source org, accept the data share.
    
    By default, the target org stores the data share in the default data space. To move the objects in the data share to your desired data space, see [Add Data to a Data Space Using Data Lake Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_add_data_lake_objects_to_a_data_space.htm&type=5&language=en_US).
    
    To stop receiving the data shares, ask an admin of the source org to remove your org as a data share target.