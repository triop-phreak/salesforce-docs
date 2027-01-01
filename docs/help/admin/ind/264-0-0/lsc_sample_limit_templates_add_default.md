---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 054b715c2bb5d626b01f03d8ee307b50d705390468324250c9d0883d9385faba
title: Add Default Sample Limit Templates to Your Salesforce Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limit_templates_add_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limit_templates_add_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78e654a291d10657a70417b826d5916f10f44c72f827e2cff1387c64f35a2af8
description: Life Sciences Customer Engagement provides a generic sample limit template and several country-specific templates that you can add to your org. These templates contain predefined rules and operations for sample distribution, and they can’t be edited or deleted.
products:
  - Life Sciences
release: "264"
---
# Add Default Sample Limit Templates to Your Salesforce Org

Life Sciences Customer Engagement provides a generic sample limit template and several country-specific templates that you can add to your org. These templates contain predefined rules and operations for sample distribution, and they can’t be edited or deleted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163390e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163390e66 ">To add default sample limit templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163390e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

These templates are available for you to add to your org.

- Belgium
- Generic Template
- Germany AMG
- Germany AMG + EPFIA
- Italy Class A
- Italy Class C
- Netherlands
- Turkey

1. From the App Launcher, find and select **Admin Console**.
2. Select **Sample Limits**, and then select **Sample Limit Templates**.
3. Select **Add Default Templates**.
    
    If the templates are added already, you don't see this button.
4. Review the templates, and then add them to your org.

To see each template's rules and conditions, assign the template to a product from the Template Product Assignments page. Then, from the App Launcher, find the Provider Sample Limit Template Assignment record that was created. Open the template, or review the rules in the Rule Conditions field.