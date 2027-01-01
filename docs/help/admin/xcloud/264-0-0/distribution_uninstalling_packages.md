---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53aa71b6614c1bc2277d6a2680293db696a7bfc6321726370cf9dc541cad9925
title: Uninstall a Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/distribution_uninstalling_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.distribution_uninstalling_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8698c4986d5c87e902872f4e1cb9f0e18f59db15861d3eb535559903be8be82d
description: Uninstalling a managed package removes its components and data from the org. During the uninstall process, any customizations, including custom fields or links, that you’ve made to the package are removed.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Uninstall a Managed Package

Uninstalling a managed package removes its components and data from the org. During the uninstall process, any customizations, including custom fields or links, that you’ve made to the package are removed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59646e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59646e83 ">To uninstall packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59646e83 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

If you choose to save a copy of the package data, we create an export file containing the package data, associated notes, and any attachments. If you’re exporting a large amount of data, the package uninstall process takes time to complete. When the uninstall is complete, we send an email containing a link to the exported file to the user performing the uninstall. We delete export files two days after a completed package uninstall.

1. From Setup, enter Installed Packages in the Quick Find box, then select **Installed Packages**.
2. Click **Uninstall** next to the package that you want to remove.
3. Determine whether to save and export a copy of the package’s data, and then select the corresponding radio button.
4. Select **Yes, I want to uninstall** and click **Uninstall**.

- If you’re uninstalling a package that includes a custom object, all components on that custom object are also deleted. Deleted items include custom fields, validation rules, custom buttons, and links, workflow rules, and approval processes.
- You can’t uninstall a package whenever a component not included in the uninstall references any component in the package. For example:
    - When an installed package includes any component on a standard object that another component references, Salesforce prevents you from uninstalling the package. An example is a package that includes a custom user field with a workflow rule that gets triggered when the value of that field is a specific value. Uninstalling the package would prevent your workflow from working.
    - When you’ve installed two unrelated packages that each include a custom object and one custom object component references a component in the other, you can’t uninstall the package. An example is if you install an expense report app that includes a custom user field and create a validation rule on another installed custom object that references that custom user field. However, uninstalling the expense report app prevents the validation rule from working.
    - When an installed folder contains components you added after installation, Salesforce prevents you from uninstalling the package.
    - When an installed letterhead is used for an email template you added after installation, Salesforce prevents you from uninstalling the package.
    - When an installed package includes a custom field that’s referenced by Einstein Prediction Builder or Case Classification, Salesforce prevents you from uninstalling the package. Before uninstalling the package, edit the prediction in Prediction Builder or Case Classification so that it no longer references the custom field.
- You can’t uninstall a package that removes all active business and person account record types. Activate at least one other business or person account record type, and try again.
- You can’t uninstall a package if a background job is updating a field added by the package, such as an update to a roll-up summary field. Wait until the background job finishes, and try again.