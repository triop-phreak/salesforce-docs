---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d69f45f33503a454c377dcb03cf13bb3ef9b5f6f627e654a6baae5599862f3e
title: Identify Prospects Who Confirmed Their Opt-In
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_double_opt_in_create_custom_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_double_opt_in_create_custom_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbab73ff38064d415a40628498d65832178e91bfadf5d1efede59811cf04359d
description: To identify whether a prospect has confirmed their subscription, create a custom prospect field in Account Engagement. This field doesn’t need to sync with Salesforce.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Identify Prospects Who Confirmed Their Opt-In

To identify whether a prospect has confirmed their subscription, create a custom prospect field in Account Engagement. This field doesn’t need to sync with Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77453e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77453e59 ">To create custom fields</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77453e59 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Prospect Fields page.
    - In Account Engagement, select **Admin** | **Configure Fields** | **Prospect Fields**.
    - In the Lightning app, select **Account Engagement Settings** | **Object and Field Configuration** | **Prospect Fields**.
2. Click **\+ Add Custom Field**.
3. Enter **Confirmed Opt-In** for the field name.
4. For the field type, select **Checkbox**, and then select the option to use predefined values for the checkboxes.
5. Enter a value to indicate confirmation, such as True. To sync with Salesforce, you must add another value, such as False.
6. Click **Create Custom Field**.

Next, create a form handler with a completion action that updates the custom prospect field you created each time someone confirms their subscription.