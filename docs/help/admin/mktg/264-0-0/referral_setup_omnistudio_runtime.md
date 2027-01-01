---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de1bfe5bc242c3e4670bf37a9ee669b60dfd8142c70453b1fac2e8af88b26556
title: Disable Omnistudio’s Managed Package Runtime Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_omnistudio_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_omnistudio_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 983f33d22d848c80137a7f6e01bf99a53c1fcf1a305c7dddb2dbb373064e94a9
description: To speed up the activation of referral promotion widgets and their corresponding flexcards, disable Omnistudio’s Managed Package Runtime setting. After a marketing manager activates a promotion’s widget, the widget’s corresponding flexcard is automatically activated. Admins can embed the widget’s activated flexcard on Experience Cloud sites and external websites.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Disable Omnistudio’s Managed Package Runtime Setting

To speed up the activation of referral promotion widgets and their corresponding flexcards, disable Omnistudio’s Managed Package Runtime setting. After a marketing manager activates a promotion’s widget, the widget’s corresponding flexcard is automatically activated. Admins can embed the widget’s activated flexcard on Experience Cloud sites and external websites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing and Omnistudio</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18233e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18233e72 ">To enable Omnistudio’s Managed Package Runtime setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18233e72 ">
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you enable Omnistudio’s Managed Package Runtime setting, you must install the Omnistudio package in the org.

1. From Setup, in the Quick Find box, enter OmniStudio Settings, and then select **OmniStudio Settings**.
2. Disable **Managed Package Runtime**.

#### See Also

- [_Salesforce Help_: Disable Managed Package Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&language=en_US)
- [_Salesforce Help_: Standard OmniStudio Content and Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_omnistudio_content_and_runtime.htm&language=en_US)