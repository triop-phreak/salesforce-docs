---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5a3ceba408cf465c8ab3e01c786218cbe2eb6e3bab97a346baa226aa486734a
title: Stage Management Editions Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a57f4f83e30516f0405b7bc10b8afbc07c49c5eabf6bb990f0d0b1b1287c09a
description: Review the supported products and editions for Stage Management. Then learn about how your product handles permissions and how to assign them.
products:
  - Manufacturing
release: "264"
---
# Stage Management Editions Permissions

Review the supported products and editions for Stage Management. Then learn about how your product handles permissions and how to assign them.

- [User Interface](#stage_management_editions_permissions__ui)
- [Editions](#stage_management_editions_permissions__editions)
- [Required Permissions](#stage_management_editions_permissions__perms)
- [Customizing Permissions](#stage_management_editions_permissions__perms_customize)

## User Interface

The Stage Management feature is available in Lightning Experience.

## Editions

- Public Sector Solutions: Agentforce 1, Enterprise, Performance, and Unlimited Editions
- Automotive Cloud: Enterprise, Unlimted, and Developer Editions
- Education Cloud: Enterprise Performance, Unlimited, and Developer Editions
- Financial Services Cloud: Professional, Enterprise, and Unlimited Editions
- Health Cloud: Enterprise and Unlimited Editions
- Insurance Cloud: Enterprise, Unlimited, and Developer Editions
- Life Sciences Cloud: Enterprise and Unlimited Editions
- Manufacturing Cloud: Enterprise, Unlimited and Developer Editions.

## Required Permissions

To use Stage Management, Salesforce admins and users need the user permission Stage Management Design User, Stage Management User, and Integration Orchestration User. Typically, a Salesforce admin assigns a permission set, which includes this user permission. Because multiple products include this feature, the products and licenses in your org determine the available permission set.

Most products use the same permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.052631578947366%">
          <col style="width:78.94736842105263%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d404e123">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d404e126">Available In These Products</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d404e123 ">
              <p>Dynamic Common Orchestrator User</p>
              <p>Stage Management User </p>
              <p style="margin-bottom:0;">Stage
                Management Design User</p>
            </td>

            <td data-label="Available In These Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d404e126 ">
              <ul>
                <li>Public Sector Solutions</li>

                <li>Financial Services</li>

                <li>Insurance Cloud</li>

                <li>Health Cloud</li>

                <li>Life Sciences Cloud</li>

                <li>Automotive Cloud</li>

                <li>Manufacturing Cloud</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Some products provide different permission sets or permission set groups.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.052631578947366%">
          <col style="width:36.84210526315789%">
          <col style="width:42.10526315789473%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d404e192">Product</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d404e195">Permission Set or Permission Set Group</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d404e198">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d404e192 ">Education Cloud</td>

            <td data-label="Permission Set or Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d404e195 ">
              <ul>
                <li>Education Cloud Limited Access</li>

                <li>Education Cloud Full Access</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d404e198 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d404e192 ">Financial Services Cloud</td>

            <td data-label="Permission Set or Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d404e195 ">
              <ul>
                <li>FSC Sales</li>

                <li>FSC Service</li>

                <li>FSC Comprehensive</li>

                <li>Financial Services Cloud Extension</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d404e198 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Don't see your product here? Contact your account executive for more information. Or look for a permission set that includes the user permission Industries Stage Management. To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup. Review your cloud’s documentation, too.

## Other Required Permissions

Salesforce admins need the Omnistudio Admin and Rule Engine Designer permissions to create Omniscripts and Expression sets. Users require Omnistudio User and Rule Engine Runtime permissions to run the Omniscripts and Expression sets, respectively.

## Customizing Permissions

If you customize Stage Management, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the Stage Management permission set in addition to your custom permission sets. This approach makes sure that users always have the latest default permissions and is an alternative to cloning permission sets.