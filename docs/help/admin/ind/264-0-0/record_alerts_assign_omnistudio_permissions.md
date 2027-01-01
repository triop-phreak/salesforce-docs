---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bab41eb6be5f8443c69e1a3329a0de7a4e03339b84eb4b508feeeb745882614
title: Assign OmniStudio Permissions to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_assign_omnistudio_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_assign_omnistudio_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2f9acac522c6579ee40faecced1167aad5b4e1fc8266c868dae4e184fffd952
description: Give your Salesforce users access to OmniStudio so they can create and execute FlexCards and Integration Procedures.
products:
  - Manufacturing
release: "264"
---
# Assign OmniStudio Permissions to Users

Give your Salesforce users access to OmniStudio so they can create and execute FlexCards and Integration Procedures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2568e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2568e43 ">To use FlexCards and Integration Procedures for <span>Record Alerts</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2568e43 ">
              <p style="margin-bottom:0;">OmniStudio Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Add the OmniStudio Admin permission set to Enabled Permission Sets, then save your changes.
5. Repeat for each user you want to give permissions to.

To configure different levels of access for your users, see Post-Installation instructions in the OmniStudio Release Summary for Installation and Upgrade.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-record_alerts-264-0-0-production-enus/6a47dcc1-7428-40ee-ac0e-477f5d751dd1/images/icon_note.png)

Note FlexCards and Integration Procedures aren't supported in legacy OmniStudio for Vlocity.

#### See Also

- [_Salesforce Help_: OmniStudio Release Summary for Installation and Upgrade](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&type=5&language=en_US)
- [_Salesforce Help_: OmniStudio Permission Sets Licenses](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses.htm&type=5&language=en_US)