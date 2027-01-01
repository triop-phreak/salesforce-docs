---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a0a4b3c4a611927aa618c609cc864e4bb58cd1a515fff7ed6d0bf6dc0767040
title: Set Up the Actionable Relationship Center in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_actionable_relationship_center_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_actionable_relationship_center_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dd89e72cd8bafae3d2b8535dcc1332f563d19dc3020d5b510ba39fc9c55f581
description: Set up the Actionable Relationship Center (ARC) so that your users can start using pre-configured healthcare ARC graphs on record pages. To let users access Actionable Relationship Center (ARC) in Health Cloud, enable group membership.
products:
  - Health
release: "264"
---
# Set Up the Actionable Relationship Center in Health Cloud

Set up the Actionable Relationship Center (ARC) so that your users can start using pre-configured healthcare ARC graphs on record pages. To let users access Actionable Relationship Center (ARC) in Health Cloud, enable group membership.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited </strong>Editions with Health Cloud or Health Cloud for Life Sciences</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128494e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128494e60 ">To enable relationship groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128494e60 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128494e60 ">To access Health Cloud objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128494e60 ">Health Cloud Foundation</td>

          </tr>
        </tbody>
      </table>

To use Actionable Relationship Center with Health Cloud, you must enable the setting to enable contacts to relate to multiple accounts and person accounts, which are used to represent patients.

1. From Setup, in the Quick Find box enter Group Membership, and then select **Group Membership Settings**.
2. Enable Group Membership Settings.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Enabling this setting provides access to three objects: Contact Contact relationship, Account Account relationship, and Party Role relationship.

#### See Also

- [_Salesforce Help_: Get to Know ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_arc_get_to_know.htm&type=5&language=en_US)
- [_Salesforce Help_: Types of Relationships in ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_arc_associations.htm&type=5&language=en_US)
- [_Salesforce Help_: Manage Client Records and Relationships](https://help.salesforce.com/s/articleView?id=ind.fsc_arc_associations.htm&type=5&language=en_US)