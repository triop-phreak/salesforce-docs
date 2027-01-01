---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dbaa66f1458582512dac0eb9f7da66f36f33ae9440e72fa1fa49088ddceb4aa
title: View the Security Center Essentials Response Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sce_view_security_center_essentials_response_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sce_view_security_center_essentials_response_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4421a90d87481c50ddfe7444d8d22318ba58115bb7cee6d3b2e3361751388484
description: The Security Center Essentials Response Log is a read-only list of automated threat containment actions that Salesforce Security performs on your organization's behalf. Use the log to quickly identify which threats are resolved and focus your attention where it's needed.
products:
  - Security
release: "264"
---
# View the Security Center Essentials Response Log

The Security Center Essentials Response Log is a read-only list of automated threat containment actions that Salesforce Security performs on your organization's behalf. Use the log to quickly identify which threats are resolved and focus your attention where it's needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d47761e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47761e61 ">To view Security Center Essentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47761e61 ">View Security Center Pages system permission</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note

This content relates to Security Center Essentials. Licensed Security Center customers get the full-featured, multitenant version with additional capabilities.

1. From the App Launcher, find and select **Security Center**. Security Center Essentials appears.
2. On the dashboard, under Security Landscape, click **Response Log**.
3. Sort the list by detection timestamp if needed.
4. To view details for an action, click its link.

![Security Center Essentials Response Log showing 10 actions of type Step-Up MFA Reauthorization, along with status, action performed by, target entity, and timestamps.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sce_response_log_list.png)