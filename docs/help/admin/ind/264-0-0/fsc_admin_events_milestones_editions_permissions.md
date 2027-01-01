---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 239818c48a6608982ad1247746ca94b95f60252d8d15be6397a30d2623b3f4b8
title: Events and Milestones Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_events_milestones_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_events_milestones_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52025288da286a613277d10735af4f54bd967e620620b2c3994edf950bf98263
description: Review the supported editions and permissions for Events and Milestones. Then learn about how your product handles permissions and how to assign them.
products:
  - Manufacturing
release: "264"
---
# Events and Milestones Editions and Permissions

Review the supported editions and permissions for Events and Milestones. Then learn about how your product handles permissions and how to assign them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Financial Services Cloud: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Required Events and Milestones Permissions

To use Events and Milestones, Salesforce admins and users need one of these permission sets. Typically, a Salesforce admin assigns a permission set that includes this user permission. Because the feature is included in multiple products, the products and licenses in your org determine which permission set is available.

These permission sets provide full access to the Events and Milestones feature and the associated objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d745e79">PRODUCT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d745e82">PERMISSION SET</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PRODUCT" class="slds-cell-wrap" style="vertical-align:top;" headers="d745e79 ">Financial Services Cloud</td>

            <td data-label="PERMISSION SET" class="slds-cell-wrap" style="vertical-align:top;" headers="d745e82 ">
              <p>FSC Insurance</p>
              <p>OR</p>
              <p>FSC Sales</p>
              <p>OR</p>
              <p>FSC
                Service</p>
              <p>OR</p>
              <p>FSC Sales and Service</p>
              <p>OR</p>
              <p>Financial Services
                Cloud Extension</p>
              <p>OR</p>
              <p style="margin-bottom:0;">FSC Foundation</p>
            </td>

          </tr>
        </tbody>
      </table>

## Customizing Permissions

If you customize Events and Milestones, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the Events and Milestones Component permission in addition to your custom permission sets. This approach ensures that you always have the latest default permissions and is an alternative to cloning permission sets.