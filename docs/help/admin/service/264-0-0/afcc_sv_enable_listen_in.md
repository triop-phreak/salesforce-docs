---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f44116a575c2466e5b8756c2a5eb0579e6b70e206a236b60bd1b600c3263f25
title: Enable Listen In for Agentforce Contact Center Supervisors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_enable_listen_in.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_enable_listen_in.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad64c8342228c583b4609551cdfe8404b2babd425a10e381cb3cd369f37bde1c
description: Enable supervisors to listen in to any ongoing call from the Command Center for Service.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Enable Listen In for Agentforce Contact Center Supervisors

Enable supervisors to listen in to any ongoing call from the Command Center for Service.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64150e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64150e70 ">To edit user permissions and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64150e70 ">Manage Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64150e70 ">To set default sharing access and change the <code>Grant Access Using
         Hierarchies</code> option:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64150e70 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

1. Verify that supervisors in the contact center have the Agentforce Contact Center Supervisor (Salesforce Voice) permission set assigned.
2. To give supervisors access to voice call records owned by contact center reps, set up a role hierarchy. Assign supervisor users a role that is above reps in the hierarchy.

#### See Also

- [Enable User Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_app_perms.htm&language=en_US)
- [Controlling Access Using the Role Hierarchy](https://help.salesforce.com/s/articleView?id=platform.security_controlling_access_using_hierarchies.htm&language=en_US)