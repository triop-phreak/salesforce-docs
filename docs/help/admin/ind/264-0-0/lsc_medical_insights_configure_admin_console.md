---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6cf85fd117ecad236902630b5bca32633818683336025ebe09555019d6f3054
title: Configure Medical Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_insights_configure_admin_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_insights_configure_admin_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da28afbfc78d26e403e927e7efaf69da7ab9f9eeb9a4630a1998dac983e1c76b
description: Configure the settings in Admin Console to enable users to capture insights, add more details and mandate certain required fields before saving them.
products:
  - Life Sciences
release: "264"
---
# Configure Medical Insights

Configure the settings in Admin Console to enable users to capture insights, add more details and mandate certain required fields before saving them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101109e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101109e68 ">To configure medical insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101109e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select the **Life Sciences Commercial** app.
2. Click **Admin Console**.
3. Click **Insights** and then click **Insight Settings**.
4. In Apply settings To, select the required profile from the drop down.
5. In the Mobile-Specific Settings section, select the required settings for Medical Insights.
    1. Select **Require users to associate an account with an insight** to ensure every insight is linked to an account before it's saved.
    2. Select **Let users capture insights from an account record page** to let users log insights without leaving the account context.
    3. Select **Let users associate a product with an insight** to let users link a relevant product while capturing an insight.
    4. Select **Require users to associate a product with an insight** to ensure product context is always captured before an insight is saved.
    5. Select **Require users to associate a tag with an insight** to ensure insights are always categorized before they're saved.
    6. Select **Hide the accounts field in the insights capture** form to simplify the capture form when account association isn't needed.
    7. Select **Hide the tags field from the insights capture form** to simplify the capture form when tagging isn't required.
    8. Select **Let users access standard and custom insights tab in the mobile app** to enable users to switch to the new mobile insight experience.