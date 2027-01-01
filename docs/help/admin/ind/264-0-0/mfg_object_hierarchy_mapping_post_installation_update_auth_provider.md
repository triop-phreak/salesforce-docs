---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca309db2f915277e2d756034977c9797e5ba0579cb96db94228f96946b494b53
title: Configure the Authentication Provider for Object Hierarchy Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_object_hierarchy_mapping_post_installation_update_auth_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_post_installation_update_auth_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd90fa2a3c83e6657507855d6b976e8b02b4ec426d24b89804d2aeae2d3ee9ee
description: Configure the authentication provider for the connected app used with Object Hierarchy Mapping.
products:
  - Manufacturing
release: "264"
---
# Configure the Authentication Provider for Object Hierarchy Mapping

Configure the authentication provider for the connected app used with Object Hierarchy Mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120721e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120721e66 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120721e66 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120721e66 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120721e66 ">Customize Application AND Manage Auth. Providers</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note The Object Hierarchy Mapping package provides a default Authentication Provider configuration. Update the authentication provider with the Consumer key and Consumer secret of the connected app.

1. From Setup, in the Quick Find box, enter Identity, and then select **Auth. Providers**.
2. Click **Edit** in the dropdown menu next to ApexMDAPIAuth.
3. Specify the Consumer Key and Consumer Secret that you copied from the ApexMDAPIApp connected app.
4. Click **Save**.
5. Make a note of the Callback URL. You’ll update the connected app configuration with this information next.
    
    ![Auth. provider callback URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/object_hierarchy_mapping_callback_url.png)

#### See Also

- [Configure a Salesforce Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_sfdc.htm&type=5&language=en_US)