---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1413180830a04601e6d5c5179feb7405d647da61057abd8d4f032f7ccaedcdba
title: Use Custom Components in Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_eilex_add_custom_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_add_custom_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3227046ea790255f15cb77ec61c6262191adc5f71fc9abeb77aabc63f71c5231
description: Marketers can use custom components to enhance their email templates and content by bringing in information and assets, such as surveys or event details, from third parties. Partners or developers can create custom components. Admins install custom components from an unmanaged package or via AppExchange. After a component is installed, a user can choose it when they build email content.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Use Custom Components in Email

Marketers can use custom components to enhance their email templates and content by bringing in information and assets, such as surveys or event details, from third parties. Partners or developers can create custom components. Admins install custom components from an unmanaged package or via AppExchange. After a component is installed, a user can choose it when they build email content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>any Account Engagement Edition</span> with Salesforce <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <span>Account Engagement</span> Lightning App only</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107263e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107263e82 ">To install a package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107263e82 ">Download AppExchange Package</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107263e82 ">To add a custom component to email template or email content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107263e82 ">
              <p>Access Drag and Drop Content Builder </p>
              <p style="margin-bottom:0;">and</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Anyone with email editing access can edit an email that contains a custom component, even if they don’t have permissions to add or change the component.

1. Open an email content record.
2. Click **Edit in Builder**.
3. From the left rail, drag a component from the Custom section.
    
    ![Components rail shows Custom heading with an outline.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_eilex_custom_component_list.png)

#### See Also

- [_Developer Guide_: Create Components for Email Content in Account Engagement](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-email-builder-custom-components.html)
- [Install a Package](https://help.salesforce.com/s/articleView?id=xcloud.distribution_installing_packages.htm&language=en_US)