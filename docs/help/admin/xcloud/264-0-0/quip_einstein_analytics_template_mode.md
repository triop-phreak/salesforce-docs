---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07795a542fd08fd65c08e4da0033ec79808f09c1c8e7d9c72a18373273824ad6
title: Filter CRM Analytics Dashboards Based on a Salesforce Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_einstein_analytics_template_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_einstein_analytics_template_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e35a99e445119639b25b98d736f5aed471eea60304529637eecada167a5559fe
description: Use Template Mode to add live CRM Analytics dashboards to your templates that auto-filter based on the Salesforce record they’re embedded in.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Filter CRM Analytics Dashboards Based on a Salesforce Record

Use Template Mode to add live CRM Analytics dashboards to your templates that auto-filter based on the Salesforce record they’re embedded in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36120e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36120e52 ">To configure the CRM Analytics live app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36120e52 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To configure the CRM Analytics live app in Quip, you need a CRM Analytics Growth or CRM Analytics Plus license.

1. In a document, enter @CRM Analytics. Click **Insert**.
2. Select the dashboard you want to dynamically filter based on a record, and click **Choose Dashboard**.
3. To set up Template Mode, click the **CRM Analytics** dropdown and select **Template Mode**.
    
    ![Configure Template Filters modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_ea_template_mode_ga.png)
4. To dynamically update your CRM Analytics dashboard global filters based on a Salesforce record, click the **edit pencil** and enter the filter values using [mail merge syntax](https://help.salesforce.com/s/articleView?id=xcloud.quip_mail_merge.htm&release=264.0.0&type=5 "Templates save time copying and pasting, standardize your business practices, and help you get the most out of your Salesforce data. To auto-fill your embedded templates with data from a Salesforce record, you can use Salesforce Template Data Mentions or mail merge syntax.").
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_tip.png)
    
    Tip Mail merge syntax is case-sensitive. To auto-filter the Category filter using mail merge syntax, enter \[\[Account.Id\]\] and not \[\[Account.ID\]\].
5. Click **Apply** and **Done**.
6. After you finish configuring your template, add it to the Quip Document component.

After a user creates a document from a template in Salesforce, the CRM Analytics live app auto-filters based on that record.