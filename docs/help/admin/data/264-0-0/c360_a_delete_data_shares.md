---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec740674aedd8fe92a948a9a7127c59f36cc0994c2d3ff59d20e2106bec4fc39
title: Delete a Data Share
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_delete_data_shares.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_delete_data_shares.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a3c18004ec0982cda9222980e7b650df9ef5ea67a51f2aa72591654ebc88a38
description: In Data Cloud you can delete an unlinked data share that's no longer needed.
products:
  - Data 360
release: "264"
---
# Delete a Data Share

In Data Cloud you can delete an unlinked data share that's no longer needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d102021e63">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102021e63 ">To delete data shares:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102021e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the Data Shares tab.
    
    Before you delete the data share, make sure that it’s not linked to a target. You can’t delete a linked data share.
2. Click the data share that you want to delete.
3. On the data share record home page, click **Delete**.
4. In the confirmation window, click **Delete**.

#### See Also

- [_Salesforce Help_: Link or Unlink Data Shares and Data Share Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_link_data_shares_with_data_share_target.htm&release=264.0.0&type=5 "Link data shares with a data share target to make them available to an external system. You can also unlink a data share from a data share target.")