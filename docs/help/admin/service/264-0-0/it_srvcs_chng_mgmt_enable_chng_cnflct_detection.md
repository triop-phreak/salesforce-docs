---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0b0235e72979f6752100c96130d0e88e0565b993cf8e7afb2fb8ab41ffac3ab
title: Set Up Change Request Conflict Detection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_chng_mgmt_enable_chng_cnflct_detection.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_chng_mgmt_enable_chng_cnflct_detection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69f148c4289012debb56e5bced02179d1fdf2d1741e51df41b30e920ac7b1cc8
description: Identify and manage potential conflicts early in the change lifecycle by enabling change request conflict detection. When active, conflict detection creates conflict records when overlapping change requests affect the same configuration item during the same scheduled period, helping change managers and fulfillers review and resolve conflicts before deployment.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up Change Request Conflict Detection

Identify and manage potential conflicts early in the change lifecycle by enabling change request conflict detection. When active, conflict detection creates conflict records when overlapping change requests affect the same configuration item during the same scheduled period, helping change managers and fulfillers review and resolve conflicts before deployment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67136e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67136e71 ">To enable Change Request Conflict Detection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67136e71 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note

To view and manage configuration item conflicts, the change managers and fulfillers must also have at least read access to the affected configuration item records.

CMDB is connected and configuration items are available.

View detected conflicts directly on a change request record to reschedule requests or mark conflicts as resolved.

After you turn on change request conflict detection and configure the change request conflict settings, Salesforce activates out-of-the-box template flows that implement configuration item conflict detection. These flows use the change request conflict object to store detected conflicts.

The out-of-the-box implementation includes these flows:

- Two record-triggered parent flows. One runs when a configuration item is associated with a change request, and the other runs when a change request schedule is updated.
- One child autolaunched flow that evaluates overlapping change requests and creates conflict records.

The parent flows call the child flow to verify whether other change requests are scheduled for the same configuration item during overlapping time periods.

You can also clone and flow templates for other conflict detection use cases, such as detecting conflicts based on events or resources.

1. From the Salesforce Go page, go to the Features tab, and search for and select **Change Management**.
2. In the Unlock Advanced Functionality section, select **Turn On Change Request Conflict Detection**.
3. To detect when the same configuration item is affected by multiple change requests scheduled during the same period, click **Configure**.
4. Turn on **Configuration Item Conflicts**.
5. Save your changes.
    
    Salesforce creates and deploys active versions of the record-triggered template flows.
    
    The Conflicts Detected is displayed on the change request record page when you turn on conflict detection. If the card isn’t visible, you can add it to the record page using Lightning App Builder.