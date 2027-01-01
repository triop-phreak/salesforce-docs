---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6ee0edc87934b70979ae50a22cf6dc0804da4e854286a346727cf250c47ec0d
title: Set Field-Level Security with a Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_set_field_level_security_with_a_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_set_field_level_security_with_a_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e1e8ca3def7b8df839778bbf72eba56ed929b62ef06a1a70f55a56b08e934dd
description: To assign field-level security on the Swarm Member object, add a permission set for reviewers and viewers. To assign different permissions for each group, create separate permission sets. Although you can set field-level security on profiles from Object Manager, Salesforce recommends using permission sets.
products:
  - Service Cloud
release: "264"
---
# Set Field-Level Security with a Permission Set

To assign field-level security on the Swarm Member object, add a permission set for reviewers and viewers. To assign different permissions for each group, create separate permission sets. Although you can set field-level security on profiles from Object Manager, Salesforce recommends using permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d195165e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195165e38 ">To edit the field permissions of a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195165e38 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195165e38 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195165e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Consider these guidelines when granting field access on the Swarm Member object to users.

- Grant swarm members and anyone who views results Read access on these fields: AI Rationale, AI-Selected Tier, Confirmed By, Confirmed Date Time, and Confirmed Tier.
- Grant reviewers, such as support managers, Edit access to these fields: Confirmation Note and Confirmed Tier. And grant them Read access on the other fields.
- Limit Edit access to reviewers. For example, users with Edit access on the Confirmed Tier field can confirm or change any swarm member's tier, including their own.

1. Open the permission set.
2. In Object Settings, select **Swarm Members**, and then click **Edit**.
3. Under Field Permissions, select **Read Access** or **Edit Access** for each contribution field.
    
    ![Field permissions for Swarm Member contribution fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/service_set_field_level_security_with_a_permission_set.png)
4. Save the permission set, and assign it to your users.