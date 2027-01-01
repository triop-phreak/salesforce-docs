---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84540142a9d2638caea90fdeb7cdc3772cc1269c56401d8fa46107a35ba924d9
title: Clone a Data 360 Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_clone_a_data360_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_clone_a_data360_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28a7c1d39b62c82ef54db65d0b09bdc75b075058fdba51c9191585655bcb22fb
description: Create a Data 360 sandbox by cloning an existing configured sandbox to save time and maintain environment consistency. Cloning saves time by automatically copying data model objects, relationships, identity resolution rules, and data stream definitions from the source sandbox to the clone.
products:
  - Data 360
release: "264"
---
# Clone a Data 360 Sandbox

Create a Data 360 sandbox by cloning an existing configured sandbox to save time and maintain environment consistency. Cloning saves time by automatically copying data model objects, relationships, identity resolution rules, and data stream definitions from the source sandbox to the clone.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d31481e69">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31481e69 ">To clone a Data 360 sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31481e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Manage Sandboxes</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Provision Data 360 in the source sandbox.
- Check your org has available sandbox licenses for the clone type you want to create.
- Log in to the default data space.

1. Log in to your production org or the org containing the source sandbox.
2. From Setup, enter Sandboxes in the Quick Find box, then select **Sandboxes**.
3. Select the sandbox that you want to clone and click **Clone**.
    
    If Clone is unavailable, verify that the source sandbox is in **Active** status. You can't clone a sandbox during refresh, maintenance, or deletion.
4. Enter a name and description for the new sandbox.
5. Select the sandbox type (Developer, Developer Pro, Partial Copy, or Full) and click **Create**.
    
    Avoid making changes in your source org during the sandbox cloning process. When your sandbox is ready for use, you receive an email notification that your sandbox has completed copying.
6. After the cloning process is complete, log in to the new sandbox from your production org just like any other sandbox.

Verify that the clone copied all configurations in **Data Cloud Setup**.