---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80b871ee2b2ed612a9baac3890e595934c12e16b6d101d83ae1b44b9eaff38d7
title: Lock a Dataset from Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_lock_dataset_from_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_lock_dataset_from_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a21507f61c37117a96a1c331c567fcf379ef1d14fa1734130fd53daa4f11d36
description: After you load a reference dataset, prevent an emissions factor value from being updated by locking the emissions factor record.
products:
  - Net Zero
release: "264"
---
# Lock a Dataset from Updates

After you load a reference dataset, prevent an emissions factor value from being updated by locking the emissions factor record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36750e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36750e72 ">To enter and modify emissions factors:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36750e72 ">
              <p><span>Net Zero Cloud</span> Manager</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><span>Net Zero Cloud</span> Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select an emissions factor, such as Air Travel Emissions Factors.
2. Open a record.
3. To lock the record, select **Lock Dataset Update For Record**.