---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d94b414692d965fb1545ac1c3200a5fad48114e6fff5da1137b26626102ee36
title: Retail Execution Permission Set Considerations (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_permsets_retail_execution_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_permsets_retail_execution_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2af05e220a29d7bc7664668a1eaafa6ed9ccb8c71ba03262cddbcd66e55964f
description: Review these important considerations for setting up permission sets.
products:
  - Consumer Goods
release: "264"
---
# Retail Execution Permission Set Considerations (Enhanced Model)

Review these important considerations for setting up permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

- Unmanaged Permission Sets:
    - The permission sets in the Permission Sets before Summer ’24 table are unmanaged. In the Permission Sets after Summer ’24 table, some permission sets such as CGCloud Retail User are also unmanaged. Unmanaged permission sets upload with the metadata during managed package installation. This occurs during the metadata deployment when you complete the post-installation tasks.
    - After a push upgrade, manually adopt any modified unmanaged permission sets, as noted in the Salesforce Release Notes.
- Metadata API Risk Mitigation: When you create profiles via Metadata API, there’s a risk of creating profiles without the necessary permissions. To mitigate the risk and to make sure that retail users have the necessary tab access for standard objects and user permissions for retail execution activities, if you’re creating profiles via Metadata API version 60 or later, assign the CGCloud Retail Standard User unmanaged permission set to all users in both the new and old permission set tables.
- Permission Set Customization: You can’t edit the new permission sets. For customized permission sets, clone the existing permission set, apply your changes, and assign it to the relevant users.
- License Requirements: Before you assign permission sets to a user, make sure that the user has the Consumer Goods User license.
- Permission Set Groups: Permission set groups aren't supported for Consumer Goods Cloud Mobile App users. Back-office and platform-only users who don't use the Consumer Goods Cloud Mobile App can use permission set groups as a standard platform feature.
- Relevant Assignments: Assign only those permission sets that are relevant to the user profile.