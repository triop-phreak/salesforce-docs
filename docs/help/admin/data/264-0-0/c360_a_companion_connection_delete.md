---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15a89aeccfce11dce4e9c52cbfe114cc874dab541c03339ac49496453e0f9ae6
title: Disconnect a Companion Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_companion_connection_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4e6f403f9b2d9eff71f67d03c01624a0bcbb29e7e84612e216813a2ad01e1a5
description: Disconnect a companion org from Data 360 to reassign it to a different home org or decommission the connection. Before you can disconnect, you must remove any dependent metadata and unshare all associated data spaces in the companion org.
products:
  - Data 360
release: "264"
---
# Disconnect a Companion Connection

Disconnect a companion org from Data 360 to reassign it to a different home org or decommission the connection. Before you can disconnect, you must remove any dependent metadata and unshare all associated data spaces in the companion org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d96742e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96742e64 ">To delete a companion connection </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96742e64 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In the home org, from **Data Cloud Setup**, enter Data Cloud One in the **Quick Find**, and then select **Data Cloud One**.
2. Select the companion connection you want to disconnect.
    
    The Disconnect button remains disabled until all shared data spaces for that connection are unshared.
3. For a shared data space, click **Unshare**.
    
    If the data space has active dependencies, a list of remote references appears. If no dependencies exist, the data space unshares immediately.
4. Review the dependency list to identify each remote reference you need to remove.
5. Verify that no other processes in the companion org depend on the resource, and then delete the remote reference or remove the dependency.
6. Return to **Data Cloud One** in your home org, and select **Unshare** again for that data space.
7. Repeat steps 3 through 7 for each remaining shared data space on the companion connection.
8. After all data spaces are unshared, select **Disconnect**.