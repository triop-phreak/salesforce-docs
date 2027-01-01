---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72e08fafd01830111e9f2140d483c0759691217e2ddb4f9a68ccbd587773deb3
title: Configure the Named Credentials for Object Hierarchy Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_object_hierarchy_mapping_update_named_principal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_update_named_principal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27736cc81d27ea90a277f5b3e968f7152f824e743ec1e0f2ebcaac42cfc12265
description: Named credential are used to specify the URL of a callout endpoint and its required authentication parameters in one definition. Update the named credentials for the connected app for Object Hierarchy Mapping.
products:
  - Manufacturing
release: "264"
---
# Configure the Named Credentials for Object Hierarchy Mapping

Named credential are used to specify the URL of a callout endpoint and its required authentication parameters in one definition. Update the named credentials for the connected app for Object Hierarchy Mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103993e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103993e66 ">To create, edit, or delete named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103993e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Security, and then select **Named Credentials**.
2. Click **Edit** in the quick action menu next to ApexMDAPI.
3. Update the URL to match the Callback URL for the ApexMDAPIApp connected app.
    
    ![Named credentials URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/object_hierarchy_mapping_named_credentials.png)
4. Click **Save**.
5. To finish setting up the named credential, enter your Salesforce username and password.
6. Click **Allow**.
    
    ![Allow access to connected app notification](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/managed_package_allow_access.png)
    
    The Object Hierarchy Mapping connected app is now ready to use.

#### See Also

- [Define a Legacy Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_define.htm&type=5&language=en_US)