---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a076229da6c255dd05288f616459e6fcd9ea9d3991d6024e76d2810739b6c306
title: Delete a Data Share Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_delete_data_shares_target.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_delete_data_shares_target.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 503c6ca029d2903f403027d170bf52b3b6232e9b1e8cbad31383665c19322d09
description: You can delete unlinked data share targets that you no longer need.
products:
  - Data 360
release: "264"
---
# Delete a Data Share Target

You can delete unlinked data share targets that you no longer need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d138675e63">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138675e63 ">To delete data share targets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138675e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the Data Share Targets tab.
    
    Before you delete the target, make sure that it’s not linked to a data share. You can’t delete a linked target.
2. Click the data share target that you want to delete.
3. On the data share target record home page, click **Delete**.
4. Click **Continue Delete** and confirm the deletion.

#### See Also

- [_Salesforce Help_: Link or Unlink Data Shares and Data Share Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_link_data_shares_with_data_share_target.htm&release=264.0.0&type=5 "Link data shares with a data share target to make them available to an external system. You can also unlink a data share from a data share target.")