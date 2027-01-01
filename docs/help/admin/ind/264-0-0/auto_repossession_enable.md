---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7149ddf7046bee128092e082d9b65c2738c78da0469c4620285e9c56ac68129
title: Enable Repossession Management in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4579e5b9de6831e445396f4bb4878a8963a583403539ccd77fd7fbaee542b1c6
description: Turn on Repossession Management so users can work Repossession and Repossession Item records.
products:
  - Automotive
release: "264"
---
# Enable Repossession Management in Automotive Cloud

Turn on Repossession Management so users can work Repossession and Repossession Item records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95775e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95775e63 ">To enable Repossession Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95775e63 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95775e63 ">To assign the permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95775e63 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Enable Vehicle and Asset Finance first. Then turn on Repossession Management, Repossession Management Components, and Repossession Management Decision Table, in that order. [Decision Tables](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table.htm&type=5&language=en_US) is included with your Automotive Cloud license and doesn't require separate enablement. Enabling Repossession Management doesn't grant access to Collection Plans or the Collections Overview tab. For those, enable Collections and Recovery and assign the Collections and Recovery permission sets. See [Collections and Recovery in Salesforce](https://help.salesforce.com/s/articleView?id=ind.collections.htm&type=5&language=en_US).

1. From **Setup**, in the Quick Find box, enter **Vehicle and Asset Finance**, and then select **Vehicle and Asset Finance Settings**.
2. On the Vehicle and Asset Finance Settings page, turn on **Repossession Management**.
3. Turn on **Repossession Management Components**.
4. To provision the decision table, turn on **Repossession Management Decision Table**.
5. From **Setup**, in the Quick Find box, enter **Permission Sets**, and then select **Permission Sets**.
6. Assign the Industries Repossession Management permission set to each user. Then, for reviewers, compliance administrators, and (optionally) specialists, clone the Industries Repossession Management permission set.
7. Open System Permissions on the clone, and enable the persona's system permission: Repossession Reviewer User, Repossession Compliance Administrator, or Repossession Specialist User.
    
    Assign that cloned permission set to the user instead of, or in addition to, the base permission set.

Users with these permissions can open Repossession Console and work Repossession and Repossession Item records. Collection Plan access still requires the Collections and Recovery capability and its permission sets.

See also: [Permissions for Repossession Management](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_permissions.htm&type=5&language=en_US).