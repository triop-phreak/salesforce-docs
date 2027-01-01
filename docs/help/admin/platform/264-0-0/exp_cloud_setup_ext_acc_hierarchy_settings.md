---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f17bc80bc855a4195b5736cb1a76e8d9c9498c9ae4f4f4248050066afe93599
title: External Account Hierarchies Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/exp_cloud_setup_ext_acc_hierarchy_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.exp_cloud_setup_ext_acc_hierarchy_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b417e6829c67dd735a39de89e1d6e7f06a55e932b667ff5e1723faee9ea4e83d
description: Account records owned by users with roles in child accounts that are part of an external account hierarchy share data with the parent accounts in that hierarchy.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# External Account Hierarchies Considerations

Account records owned by users with roles in child accounts that are part of an external account hierarchy share data with the parent accounts in that hierarchy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42630e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42630e81 ">To change digital experience settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42630e81 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note This feature is available in orgs with Partner or Customer Community Plus licenses.

When using an external account hierarchy, be aware of these considerations:

- Child account data is shared with the highest role at each level within the external account hierarchy.
- If Grant Access Using Hierarchies is enabled on a custom object, data shared with or owned by users is visible to the roles above those users. If Grant Access Using Hierarchies is disabled, data shared with or owned by a user isn’t visible to users in roles above them.
- You can add up to five hierarchical levels in an external account hierarchy. Contact your Salesforce account executive if you need more levels.
- You can use an external account hierarchy only for business accounts, not person accounts.
- External account hierarchies are incompatible with account role optimization (ARO).
- Internal owners of child accounts that participate in an external account hierarchy can’t manage external users in the account that they own. They lose access to the records owned by those users.
- Accounts used in an external account hierarchy can’t be merged with another account.
- An external account hierarchy must have at least one role. If a user attempts to delete the last role in an account that belongs to an external account hierarchy, the user gets an error.
- The hierarchy can contain either a partner account or a customer account, but not both.
- You can’t use a customer or partner account in more than one active external account hierarchy.
- You can have up to 100,000 external account hierarchy records per org.

#### See Also

- [Configure Digital Experiences Settings](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_settings.htm&type=5&language=en_US)
- [Configure an External Account Hierarchy](https://help.salesforce.com/s/articleView?id=platform.networks_external_account_hierarchies.htm&release=264.0.0&type=5 "Set up an external account hierarchy to share data seamlessly with other external users.")