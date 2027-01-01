---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcac9784c856c86585097931b5dbe7599eb855c69bf15b4c4fbcfdf6df56f59d
title: Create Advanced Sample Limit Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limit_templates_create_advanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limit_templates_create_advanced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b86bce64d2eaf609790777ad613fbdaa231a35a946239ac93069f31c35bff32
description: To define custom sample limit rules for more complex needs and for regions with stricter requirements, create an advanced sample limit template. For example, use an advanced template to configure sample limit rules for three years from the first drop date.
products:
  - Life Sciences
release: "264"
---
# Create Advanced Sample Limit Templates

To define custom sample limit rules for more complex needs and for regions with stricter requirements, create an advanced sample limit template. For example, use an advanced template to configure sample limit rules for three years from the first drop date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152301e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152301e66 ">To create advanced sample limit templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152301e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Sample Limits**, and then select **Sample Limit Templates**.
3. Click **New**, and then click **Advanced**.
4. Enter a unique label and API name for the template.
5. To make the template available for product assignments, select **Active**.
6. To configure this template similar to the provided country-specific templates, select **Required by Law**.
7. If the template isn’t required by law, select the enforcement type to determine what happens when sample limits are violated.
    - To block additional distributions, select **Error**.
    - To let sales reps choose whether to continue with the distribution or not, select **Warning**.
8. To determine how to apply the template's rules, select the rule operator.
9. Under Sample Limit Rules, enter a name for the first rule and how many samples can be distributed per period and per visit.
10. Select the period type, and enter the other details for the rule.
    - To enforce sample limits from the date of the first sample distribution, select **Rolling Start**. Set an interval to define how long to enforce limits after the first drop. Set an offset to add a delay or shift from the time of the first drop.
    - To enforce sample limits from a fixed start date, such as the product’s launch date, select **Fixed Start**. Set an interval to define how long to enforce limits after the start date. Set an offset to add a delay or shift from the start date.
    - To set the maximum number of samples that can be distributed within a specified date range, select **Date Range** .
    - To set the maximum number of samples that can be distributed within a calendar year, select **Calendar Year**.
11. Create more sample limit rules, or delete the ones that you no longer need.
    
    You can create up to 3 rules.
12. Save your changes.

After you save your template, you can assign it to products and run jobs to apply its sample limit rules to accounts and products.