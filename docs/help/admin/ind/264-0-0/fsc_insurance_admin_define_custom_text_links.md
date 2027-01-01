---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efd937f075fa17002dee5f70f502089aba61c73db2c8608f53ac84916e7dbced
title: Define Custom Link Texts for the List of Policies or Claims Link
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_define_custom_text_links.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_define_custom_text_links.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0825aa0d909d5c6ba183ed9e6481141d781bce4ff1bd6372e5f8695c870e6ed3
description: Help insurance agents easily navigate to clients’ policies and claims. You can change the default link texts and craft custom link texts. For example, you can use localized labels to suit agents’ needs.
products:
  - Financial Services
release: "264"
---
# Define Custom Link Texts for the List of Policies or Claims Link

Help insurance agents easily navigate to clients’ policies and claims. You can change the default link texts and craft custom link texts. For example, you can use localized labels to suit agents’ needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

On the Policy component, you see links at the bottom of the component that take you to the list of policies or list of claims. The links shown on the component depend on the component settings. For example, let’s say you edit your account or household page and configure the Policy component to include one or more participant roles, such as beneficiary, driver, or subscriber. You see the All Policies link at the bottom of the Policy component. If you haven’t set the Show only owned policies filter on the component, then you see two links at the bottom of the list: All Owned Policies and Other Policies. You can override the default text of these links.

1. On an account or household page, from Setup, select **Edit Page**.
2. Click anywhere on the Policy component to select it.
3. In the properties pane, depending on the record page, override the default value of the text fields. The default values are Custom Link Text for All Owned Policies, Custom Link Text for Other Policies, Custom Link Text for All Policies, or Custom Link Text for All Claims.
4. Save your changes.