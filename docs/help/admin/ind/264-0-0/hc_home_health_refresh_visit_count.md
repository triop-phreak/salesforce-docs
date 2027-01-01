---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f99787baea484b5fa062bd60c49aa571fdc2cb8e2ba5898eab08bf038d4da65
title: Refresh Home Visit Counts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_refresh_visit_count.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_refresh_visit_count.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01a1e77c5de7ca968197d1f944c1a28ad043bb0445e033f759038bfdb6b1f547
description: As a scheduler, get an accurate and up-to-date visit count for a care service visit plan associated with a patient. Home Health’s Update Care Visit Count flow works in the background and automates the calculation of assigned, unassigned, completed, and created visit counts. This built-in flow with its business rules and logic helps you speed up process management, save time, and reduce administrative errors.
products:
  - Health
release: "264"
---
# Refresh Home Visit Counts

As a scheduler, get an accurate and up-to-date visit count for a care service visit plan associated with a patient. Home Health’s Update Care Visit Count flow works in the background and automates the calculation of assigned, unassigned, completed, and created visit counts. This built-in flow with its business rules and logic helps you speed up process management, save time, and reduce administrative errors.

### Required Editions

The latest visit count gives you a comprehensive view of the authorization request status of the patient’s healthcare service requests and helps you make informed decisions about the patient’s care.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137676e45">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137676e45 ">To refresh visit count:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137676e45 ">Manage Home Health</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Home Health**.
2. Go to the Accounts tab and open the patient’s record page.
3. Go to the tab where the Home Health Authorization lightning component is placed.
4. Click **Refresh**.
    
    The visit count is updated with the latest numbers.