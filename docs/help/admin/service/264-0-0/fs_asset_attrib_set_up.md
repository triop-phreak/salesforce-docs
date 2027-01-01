---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dca10784806e8eb6dd66780983815b5f5de1c8652674e8ab026f85460cd2077
title: Set Up Asset Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_asset_attrib_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd8f3bea805cb140ed08ad79107daa07e3f4b8cc13c708811ae72336b23e3a33
description: Configure your Asset Attributes settings and enable user permissions.
products:
  - Field Service
release: "264"
---
# Set Up Asset Attributes

Configure your Asset Attributes settings and enable user permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34961e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34961e69 ">To configure Asset Attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34961e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34961e69 ">To enable permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34961e69 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34961e69 ">To customize related lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34961e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34961e69 ">To create and manage restriction rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34961e69 ">Manage Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34961e69 ">To view restriction rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34961e69 ">View Setup &amp; Configuration AND View Restriction and Scoping Rules</td>

          </tr>
        </tbody>
      </table>

Before you create and manage asset attributes, make sure that you complete these tasks.

1. Enable user permissions for attribute definitions and units of measure.
    1. From Setup, in the Quick Find box, enter Users, and then select **Profiles**.
    2. Select the relevant profile, and then click **Edit**.
    3. In Tab Settings, select **Default On** for Attribute Definitions and Units of Measure.
    4. In Standard Object Permissions, enable basic access permissions for Attribute Definitions and Units of Measure.
2. Add picklist values for units of measure.
    1. From the object management settings for units of measure, go to Fields and Relationships.
    2. Select **Type** and add picklist values (for example Imperial or Metric).
3. (Optional) Customize the fields to appear in the Asset Attributes related list. In the page layout of the Asset object, select the fields to show.
4. (Optional) Create restriction rules for asset attributes when sharing asset records. The rules prevent sharing confidential asset attributes along with the asset record. From the object management settings for asset attributes, go to Restriction Rules and click **Create New Rule**.

#### See Also

- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US)
- [Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US)
- [Create a Restriction Rule](https://help.salesforce.com/s/articleView?id=platform.security_restriction_rule_create.htm&type=5&language=en_US)
- [Restriction Rule Considerations](https://help.salesforce.com/s/articleView?id=platform.security_restriction_rule_considerations.htm&type=5&language=en_US)