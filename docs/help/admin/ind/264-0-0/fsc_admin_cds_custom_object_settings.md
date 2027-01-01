---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2854f63d0b1667ef6ca5b28ffedc5a0ffd5f4f7514c3c89a34f31ab2155c8fb6
title: Enable Custom Object Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_custom_object_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_custom_object_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 258a094f4a015a300dc6836012418235aed252165ceb8955fae924286eab668f
description: To grant users delete access to custom object participant records, turn on Compliant Data Sharing custom object settings.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable Custom Object Settings

To grant users delete access to custom object participant records, turn on Compliant Data Sharing custom object settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1069e103">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1069e103 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1069e103 ">Configure Compliant Data Sharing System Permission</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Compliant Data Sharing, and then select **Custom Object Settings**.
2. Turn on a setting to grant users delete access to custom object participant records.
    
    - Turn on Delete custom object participant record setting.
    
    Allow users to delete a custom object participant record when the user has edit access to the Compliant Data Sharing parent object record.
    
    - Turn on Delete custom object participant record by parent record owner setting.
    
    Allow users to delete a custom object participant record when the user is the owner of the parent record and doesn’t have delete access to the compliant data sharing parent custom object.