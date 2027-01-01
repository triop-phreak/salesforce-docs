---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a24df6e360c851de7c3728752d44e6973c474f3cb3816ebbf7fcde22388721ca
title: Disable the Managed Package Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_disable_the_managed_package_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_disable_the_managed_package_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0c9f96fac1c2b1d0d2d8f6616d67aea8a02eb12235f7ba9c3e1226ceaecdd8a
description: To use the Omnistudio standard designer in your org, disable the Managed Package Designer setting.
products:
  - Omnistudio
release: "264"
---
# Disable the Managed Package Designer

To use the Omnistudio standard designer in your org, disable the Managed Package Designer setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available beginning Spring ’25 and later releases for customers on the standard object
                model.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_note.png)

Note Starting from Summer '25, if you enable the Omnistudio license that is bundled with Salesforce Industries licenses, the Omnistudio standard designer and standard runtime are available by default. Don't install the Omnistudio package.

Before you begin, make sure you've enabled the standard runtime. See [Disable the Managed Package Runtime and Deploy Custom Lightning Web Components](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&release=264.0.0&type=5 "If you migrate from Omnistudio for Managed Packages to Omnistudio, disable the Managed Package Runtime setting. Before you disable this setting, ensure that all Flexcards and Omniscripts in use that are key to your business processes are supported in standard objects. If you add or edit an Omniscript or Flexcard after disabling this setting and use custom components to load these Omniscripts or Flexcards in Lightning App Builders and communities, the changes won’t be reflected unless you replace them with standard components. To update your existing Flexcards and Omniscripts in Lightning App Builders and communities without using the standard components, enable the Deploy Custom Lightning Web Components setting.").

The standard designer is available to new and existing users by default, depending on the Omnistudio license and version in your Salesforce org. If necessary, you can switch to the managed package designer. However, if you switch to the managed package designer, you can't edit components that are created or modified using the standard designer.

1. In Setup, find and select **Omnistudio Settings**.
2. Turn off the **Managed Package Designer** setting.
    
    If an Omnistudio component is open in the managed package designer when you switch to the standard designer, an error appears.