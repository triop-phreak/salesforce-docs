---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dff0a3852e98e99c9be3453719db524bd267a1aef3692a272432dd0d7a63bb48
title: Differences Between User Sharing with Manual Sharing and Sharing Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/security_sharing_users_manual_and_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.security_sharing_users_manual_and_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5aab8649bd1a2494f3dad2fd84b2978d49de4d39c23bcd3ca8d9dd5d7028a0a
description: Manual sharing and sharing sets provide access to different groups of users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Differences Between User Sharing with Manual Sharing and Sharing Sets

Manual sharing and sharing sets provide access to different groups of users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: both Salesforce Classic
              and Lightning Experience</p>
            <p style="margin-bottom:0;">Manual sharing available in: Salesforce Classic</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
            <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
          </td>

        </tr>
      </tbody>
    </table>

You can control who sees whom in the organization, including internal and external users, if your organization has User Sharing enabled. Manual sharing and sharing sets provide additional access beyond the organization-wide defaults and sharing rules. Some external users, such as high-volume Experience Cloud site users, don’t have roles and can’t be used in sharing rules.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example

Grant internal and most external users access to a user by creating a manual share using the Sharing button on the user detail page of that user. Grant high-volume users access to other users by creating a sharing set.

The following table shows when to use manual sharing and sharing sets.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36902e90">&nbsp;</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" id="d36902e92">Users Getting Access</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e90 ">&nbsp;</td>

                <td data-label="Users Getting Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e92 ">
                  <strong>Internal</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e92 ">
                  <strong>External (Non-high-volume users)</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e92 ">
                  <strong>High-volume users</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e90 ">
                  <strong>Internal</strong>
                </td>

                <td data-label="Users Getting Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e92 ">
                  <span id="security_sharing_users_manual_and_sets__manual_sharing"><a name="security_sharing_users_manual_and_sets__manual_sharing"><!-- --></a>Manual Sharing</span>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e92 ">Manual Sharing</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e92 ">
                  <span id="security_sharing_users_manual_and_sets__sharing_set"><a name="security_sharing_users_manual_and_sets__sharing_set"><!-- --></a>Sharing Set</span>
                </td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e90 ">
                  <strong>External (Non-high-volume users)</strong>
                </td>

                <td data-label="Users Getting Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e92 ">Manual Sharing</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e92 ">Manual Sharing</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e92 ">Sharing Set</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e90 ">
                  <strong>High-volume users</strong>
                </td>

                <td data-label="Users Getting Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e92 ">Manual Sharing</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e92 ">Manual Sharing</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36902e92 ">Sharing Set</td>

              </tr>
            </tbody>
          </table>

#### See Also

- [User Sharing Considerations](https://help.salesforce.com/s/articleView?id=platform.security_sharing_users_concept.htm&release=264.0.0&type=5 "Review these considerations before you implement user sharing.")