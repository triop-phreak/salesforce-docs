---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd2a1a8b6359a7984b2c1efee7e0b534a290bfaa8960d897a38aa345bc94b3fe
title: Configure Sharing Settings for Interaction and Interaction Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_share_interaction_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_share_interaction_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 058bcc8fc763aa43210b05bfc6863176175ba826551af443f8b7dc2ba653ce01
description: Give your users access to interaction and interaction summaries using existing Salesforce data sharing features such as organization-wide defaults, role hierarchy, and sharing rules. Like all other standard objects, by default, the Grant Access Using Hierarchies option is enabled for the Interaction and Interaction Summary objects. And you can’t disable this option from the Organization-Wide Defaults list on the Sharing Settings page. As a result, the users in a role hierarchy have access to interaction and interaction summaries for all users that are below them in the role hierarchy. To prevent users from gaining automatic access to interaction and interaction summaries owned by or shared with their subordinates in the hierarchy, disable the Role-Hierarchy-Based Sharing for Interaction Summaries setting. This action disables the Grant Access Using Hierarchies option for the Interaction and Interaction Summary objects. To configure advanced, compliant data sharing rules for interaction and interaction summaries, enable compliant data sharing for the Interaction and Interaction Summary objects respectively.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Sharing Settings for Interaction and Interaction Summaries

Give your users access to interaction and interaction summaries using existing Salesforce data sharing features such as organization-wide defaults, role hierarchy, and sharing rules. Like all other standard objects, by default, the Grant Access Using Hierarchies option is enabled for the Interaction and Interaction Summary objects. And you can’t disable this option from the Organization-Wide Defaults list on the Sharing Settings page. As a result, the users in a role hierarchy have access to interaction and interaction summaries for all users that are below them in the role hierarchy. To prevent users from gaining automatic access to interaction and interaction summaries owned by or shared with their subordinates in the hierarchy, disable the Role-Hierarchy-Based Sharing for Interaction Summaries setting. This action disables the Grant Access Using Hierarchies option for the Interaction and Interaction Summary objects. To configure advanced, compliant data sharing rules for interaction and interaction summaries, enable compliant data sharing for the Interaction and Interaction Summary objects respectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summaries_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and permissions for Interaction Summaries. Then learn about how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2833e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2833e64 ">To configure sharing settings for interaction and interaction
              summaries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2833e64 ">
              <p dir="ltr">Financial Services Cloud Extension OR FSC Sales</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To prevent users from gaining automatic access to interactions or interaction summaries owned by or shared with their subordinates in a role hierarchy, disable the Role-Hierarchy-Based Sharing for Interaction Summaries setting.
    
    1. From Setup, in the Quick Find box, enter Interaction Summary, and then select **Interaction Summary Settings**.
    2. Disable **Role-Hierarchy-Based Sharing for Interaction Summaries**.
    3. Disable **Role-Hierarchy-Based Sharing for Interactions**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/images/icon_note.png)
    
    Note These settings are available only if the Interaction Summary setting is enabled.
2. Enable compliant data sharing for the Interaction and Interaction Summary objects.
    1. From Setup, in the Quick Find box, enter Compliant Data Sharing, and then select **Object Enablement Settings**.
    2. Enable **Interaction**.
        
        To share an interaction and to access the Interaction Participant object, ensure that compliant data sharing is enabled for the Interaction object.
    3. Enable **Interaction Summary**.
        
        To share an interaction summary and to access the Interaction Summary Participant object, ensure that compliant data sharing is enabled for the Interaction Summary object.

#### See Also

- [Sharing Settings](https://help.salesforce.com/articleView?id=managing_the_sharing_model.htm&type=5&language=en_US)
- [Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds.htm&type=5&language=en_US)