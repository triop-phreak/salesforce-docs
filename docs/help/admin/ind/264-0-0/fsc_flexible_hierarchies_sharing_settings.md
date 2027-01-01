---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6421f73b32d07704e90bdc04a5a9892a57a05f740d78da303a960058efd072b2
title: Configure Sharing Settings for Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2317ccf5ebcf9642e40d3bc3bc5ef90213683ea090e2dea82a2c9ac42e7326c9
description: Your organization-wide default sharing settings give you a baseline level of access for each object and help you to extend that level of access to your users.
products:
  - Financial Services
release: "264"
---
# Configure Sharing Settings for Flexible Hierarchies

Your organization-wide default sharing settings give you a baseline level of access for each object and help you to extend that level of access to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d49724e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49724e68 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49724e68 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

In Setup, review the default organization-wide sharing settings for the objects that Flexible Hierarchies uses. Edit them to extend or restrict access as needed. You can also use permission sets, sharing rules, role hierarchies, or manual sharing to fine-tune access beyond the organization-wide default options.

1. From Setup, search and select **Sharing Settings**.
2. Review the object's Organization-Wide Defaults. Share the records of the object with required users according to your business requirements.
    
      
    | Object Name | Default Settings | Recommendations |
    | --- | --- | --- |
    | Flexible Hierarchy | Default Internal Access: Private | Private |
3. To make the Flexible Hierarchy Validation Job Run object records visible to other admins, set these organization-wide default sharing values.
    
      
    | Object Name | Default Settings | Recommendations |
    | --- | --- | --- |
    | Flexible Hierarchy Validation Job Run | Default Internal Access: Private | Public Read Only OR Public Read/Write |
4. Review the sharing settings for Flexible Hierarchy Node Summary records. You can use an independent sharing model for these records or inherit access from the Flexible Hierarchy. Follow standard platform access patterns to restrict access to sensitive summary data.
5. Save your changes.

#### See Also

- [_Salesforce Help:_ Manage Users and Data Access](https://help.salesforce.com/s/articleView?id=platform.users_manage_access.htm&language=en_US)