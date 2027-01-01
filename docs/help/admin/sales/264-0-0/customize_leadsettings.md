---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb1153122282b6f2b37555a1e8639b0dc8ff8beaa02a2e4f075521c25248d286
title: Define Default Settings for Lead Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customize_leadsettings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customize_leadsettings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67f5f80093143c4e29771e79e5bbeae1fda4344d09bccab3e99b09d7e4fa9ddc
description: Specify default lead behavior for your org so that your sales teams can nurture leads efficiently.
products:
  - Sales Cloud
release: "264"
---
# Define Default Settings for Lead Creation

Specify default lead behavior for your org so that your sales teams can nurture leads efficiently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Pro Suite</strong>, and <strong>Developer</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63532e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63532e88 ">To change lead settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63532e88 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Lead Settings, and then select **Lead Settings**. Then, click **Edit**.
2. Select a default lead owner.
    
    To email the default lead owner when they receive a lead, select **Notify Default Lead Owner**.
3. Define your lead conversion settings.
    
    Users who convert leads become the new lead owner. To prevent the **Lead Status** value from changing to the new owner's default value, select **Preserve Lead Status**.
    
    If you select **Relate Emails to Contacts Upon Lead Conversion**, the emails of the lead that's being converted to a contact are associated with the contact. If you use customized workflows, validations, or triggers, test the setting to make sure it's compatible with your automations.
4. Define your lead merge and lead email notification settings.
5. Define your LinkedIn Lead Gen settings.
    
    If you plan to use LinkedIn as a source of leads, select **Use LinkedIn Lead Sync APIs with Lead Forms**. After turning on the setting, complete the additional configuration required.
    
    See [Generate Leads from LinkedIn Lead Gen Ads](https://help.salesforce.com/s/articleView?id=sales.leads_linkedin_lead_gen.htm&release=264.0.0&type=5 "Add another source of leads for your sales team by connecting LinkedIn Lead Gen advertisements to Salesforce. When prospective customers fill out a form on your LinkedIn ad, we convert the data directly to new leads in Salesforce.").
6. Save your settings.