---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb8d96ec71aca03d2fa1bb9e0e85c8e59fcaa0f95801c2968c5531088f60bffd
title: Generate Leads from LinkedIn Lead Gen Ads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/leads_linkedin_lead_gen.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.leads_linkedin_lead_gen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5201a70db0eef06f2c2708140d24d110daa755c69a2f313827a0c59ee2fbee4
description: Add another source of leads for your sales team by connecting LinkedIn Lead Gen advertisements to Salesforce. When prospective customers fill out a form on your LinkedIn ad, we convert the data directly to new leads in Salesforce.
products:
  - Sales Cloud
release: "264"
---
# Generate Leads from LinkedIn Lead Gen Ads

Add another source of leads for your sales team by connecting LinkedIn Lead Gen advertisements to Salesforce. When prospective customers fill out a form on your LinkedIn ad, we convert the data directly to new leads in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18902e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18902e60 ">To set up LinkedIn Lead Gen:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18902e60 ">Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18902e60 ">To act as the default lead creator for LinkedIn Lead Gen:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18902e60 ">
              <p>Modify All Data</p>
              <p>AND</p>
              <p>Send Email</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access
                Activities</p>
            </td>

          </tr>
        </tbody>
      </table>

Assign the new leads to a user that you choose.

1. On the Lead Settings page in Setup, turn on **Use LinkedIn Lead Sync APIs with Lead Forms**.
2. From Setup, enter LinkedIn Lead Gen in the Quick Find box. Then click **LinkedIn Accounts**.
3. Connect a LinkedIn account to your Salesforce org.
    
    Salesforce connects the ad accounts associated with this member account to your org. All forms associated with these ad accounts generate leads in Salesforce. We recommend that you associate this member account with all your LinkedIn ad accounts and company pages.
    
    Leads submitted to LinkedIn before you connect an account don’t sync to Salesforce automatically. [Manually import](https://help.salesforce.com/s/articleView?id=sales.sales_core_import_csv.htm&release=264.0.0&type=5 "If you have permission to import data, you can import up to 50,000 contacts and leads at a time by using a CSV file and a simplified import flow. If you have access to the Data Import Wizard, or are part of an Einstein Activity Capture configuration that allows contact syncing, you can select the method you want to use at the time of import.") these leads.
4. Set up default values for leads from LinkedIn. From Setup, enter LinkedIn Lead Gen in the Quick Find box. Then click **Lead Gen Fields**.
5. Under Set Lead Defaults, enter values for the Default Lead Creator, Record Type, and Lead Source for leads generated from LinkedIn.
    
    Select a default lead creator who has the Modify All Data, Send Email, and Access Activities permissions, granted through a permission set or a user profile. Don’t use a combination of a permission set and a user profile to grant these permissions to this user.
6. Under Map Form Data, select lead fields to receive the data from LinkedIn about the form each lead comes from.
    
    For standard fields, use the string, picklist, text area, phone, date, email, datetime, or boolean data type. For custom fields, use the text or text area data type.
7. Under Map Lead Fields, select lead fields to receive the data from LinkedIn about each lead.
    
    For standard fields, use the string, picklist, text area, phone, date, email, datetime, or boolean data type. For custom fields, use the text or text area data type.
8. Under Map LinkedIn Questions to Custom fields, select custom lead fields to capture data from your LinkedIn custom form questions.
    
    With LinkedIn Lead Gen forms, you can ask leads up to three custom questions. For example, ask about their occupation. When LinkedIn sends leads to Salesforce, LinkedIn includes the text of each question and answer. Use one lead field to store each question and another to store the answer. You can then report on questions and answers by filtering leads by the question fields that you choose.
9. Under Consent Fields, select the custom lead fields to capture data from your LinkedIn form consent fields.
    
    Use LinkedIn consent fields to track leads’ preferences about communication and privacy. For example, you can create a consent named **Send me email** with a checkbox. In Setup, map one field to hold the name of the consent, **Send me email**. Map another field to hold the response provided by the lead, either yes or no.
10. Under Hidden Fields, select the custom lead fields to capture data from your LinkedIn form hidden fields.
    
    To capture campaign-specific data for each lead, use LinkedIn hidden fields. Salesforce sorts LinkedIn hidden fields in alphabetical order by field name before writing the values to the mapped fields. The first field in alphabetical order is always written to the first mapped field, and so on. Map the LinkedIn hidden fields to your Salesforce fields in alphabetical order.

#### See Also

- [Generate Leads from Your Website with Web-to-Lead](https://help.salesforce.com/s/articleView?id=sales.setting_up_web-to-lead.htm&release=264.0.0&type=5 "Generate up to 500 leads per day by capturing data from prospects who provide contact information. You can also redirect prospects to other web pages that are critical to campaign success.")
- [_External Link_: View and download leads, metrics, and analytics for Lead Gen Form campaigns](https://www.linkedin.com/help/lms/answer/a425750/view-and-download-leads-metrics-and-analytics-for-lead-gen-form-campaigns)