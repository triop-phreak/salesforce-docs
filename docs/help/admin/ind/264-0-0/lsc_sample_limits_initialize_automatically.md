---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cefe6c34a74859726ff9eae69ccedacbe8c3d3a6766fd1a8c4226797a7fe3e25
title: Automate Sample Limits for New Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limits_initialize_automatically.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_initialize_automatically.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e67611b9bc5442db4285d696c91856edfbcb72bc47e67768c501970e62bdca3
description: Define how sample limit templates are applied automatically to newly created healthcare professional (HCP) and healthcare organization (HCO) accounts.
products:
  - Life Sciences
release: "264"
---
# Automate Sample Limits for New Accounts

Define how sample limit templates are applied automatically to newly created healthcare professional (HCP) and healthcare organization (HCO) accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d149402e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149402e68 ">To enable trigger handlers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149402e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

You can initialize sample limits automatically with these template types.

- Default country-specific templates
- Default generic template
- Custom advanced templates

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")

## Turn on Trigger Handlers

To initialize sample limits automatically for all templates in your Salesforce org, first turn on trigger handlers.

1. From the App Launcher, find and select **LifeSciences Commercial**, and then select **Admin Console**.
2. Select **Trigger Handler Administration**.
3. Search for and turn on these trigger handlers.
    
    - NewAccountSampleLimitInitHandlerforHCO
    - NewAccountSampleLimitInitHandler

## Initialize Sample Limits for Specific Templates

After you turn on trigger handlers, you can choose to initialize sample limits for accounts with specific templates.

1. From the object management settings for the Account object, create a custom text or picklist field to determine the sample limit templates that are applied automatically to new HCP or HCO accounts.
2. From the App Launcher, find and select **Admin Console**.
3. Select **Sample Limits**, and then select **Sample Limit Settings**.
4. Choose whether to apply the settings at the organization level, or select the user profile or the individual user to apply the settings for.
5. In the Account Sample Limits Source Field, select the field on the Account object that determines the sample limit templates that are applied automatically to new healthcare professional or healthcare organization accounts.
6. Save your changes.

Each time that you create a new account, in the custom field that you created, enter the API name of the sample limit template to initialize for that account. After you save the record, sample limit templates are initialized automatically for the new account.

If you update the custom sample limit template field on an existing account, run the batch job manually to initialize the sample limits for that account. See [Monitor and Run Batch Jobs for Sample Limit Triggers](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_monitor_batch_jobs.htm&release=264.0.0&type=5 "Sample limit trigger handlers use batch jobs to automate the processing of large volumes of records. Track the status and health of sample limit batch jobs, and reprocess records if the batch jobs fail.").