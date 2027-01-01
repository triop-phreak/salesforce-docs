---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1994e439d19815abd9cbbc2a81681c5da3ea0228a703dacf0022618c1de1ed38
title: Record Page Save Options in Lightning App Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_app_builder_save_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_save_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 570c8cb66dc17246fb5047d56637cb7f4204a87f15dc8740b2660e8c798e02a6
description: With save options, you can define object-specific checkboxes that can be configured as part of a Dynamic Forms-enabled record save. Save options are available when editing an account or when creating, editing, or cloning a case or lead. Optionally, you can set the checkboxes to be selected by default.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Record Page Save Options in Lightning App Builder

With save options, you can define object-specific checkboxes that can be configured as part of a Dynamic Forms-enabled record save. Save options are available when editing an account or when creating, editing, or cloning a case or lead. Optionally, you can set the checkboxes to be selected by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To use save options, some setup is required.

- Set up account save options like the **Evaluate this account against territory rules on save** option for layout-based pages.
- Set up case save options like the **Case Assignment** and **Email Notification** options for layout-based pages.
- Set up lead save options like the **Lead Assignment** option for layout-based pages.

When a field section is added to an account, case, or lead record page in the Lightning App Builder, Salesforce shows the save options checkboxes. Here is an example of how configuring Save Options for an account appears in Lightning App Builder.

![The Account save options check boxes in the Lightning app builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/246_save_options.png)

Choose whether to show the assignment rule checkbox and, if so, whether the checkbox is selected by default. If you set up Case Save Options, selected by default, here is how it would appear to someone creating a case.

![The case save option checkboxes when adding a new case](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lab_dynamic_forms_save_options_case_end_user.png)

#### See Also

- [_Trailhead_ Territory Management Basics](https://trailhead.salesforce.com/content/learn/modules/territory-management-basics)
- [_Salesforce Help_ Set Up Assignment Rules](https://help.salesforce.com/s/articleView?id=service.creating_assignment_rules.htm&type=5&language=en_US)