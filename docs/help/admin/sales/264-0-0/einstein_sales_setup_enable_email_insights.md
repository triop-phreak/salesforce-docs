---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ea5044ea7fb3941af0a98c64450965668d7555e5ec7acc78195726053e34acf
title: Turn On Einstein Email Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/einstein_sales_setup_enable_email_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.einstein_sales_setup_enable_email_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eff61f4aec0a6fe66ff995747b72b8ed689a2e17b00b7bcfe3c7e95d48bff331
description: Einstein Email Insights give sales reps critical sales context alongside relevant emails, making it easier for them to send the perfect response at the perfect time. If you use Einstein Activity Capture through Performance or Unlimited editions or a Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence license, Email Insights is on by default when you turn on Einstein Activity Capture. If you have only Standard Einstein Activity Capture users, turn on Einstein Email Insights. In new orgs where Sync Email as Salesforce Activity is turned on by default, Einstein Email Insights is turned off. Turn it on manually.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Turn On Einstein Email Insights

Einstein Email Insights give sales reps critical sales context alongside relevant emails, making it easier for them to send the perfect response at the perfect time. If you use Einstein Activity Capture through Performance or Unlimited editions or a Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence license, Email Insights is on by default when you turn on Einstein Activity Capture. If you have only Standard Einstein Activity Capture users, turn on Einstein Email Insights. In new orgs where Sync Email as Salesforce Activity is turned on by default, Einstein Email Insights is turned off. Turn it on manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64029e135">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64029e135 ">To turn on Einstein Email Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64029e135 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Einstein Email Insights is available only in English.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important When Sync Email as Salesforce Activity is enabled with header only capture, Email Insights aren’t available. When Sync Email as Salesforce Activity is enabled with entire email capture, email insights are generated only for the last 90 days of email.

1. Make sure that you add your users to an Einstein Activity Capture configuration with emails enabled. If you re-enable emails, your users don’t see email insights from the time when email was disabled.
2. From Setup, in the Quick Find box, enter Einstein Activity Capture, and then select **Einstein Email Insights**.
3. Set **Show Insights** to On.
    
    - Sales reps who use Einstein Activity Capture see email insights, when available, in the activity timeline and email detail page. If your reps also use Inbox, they see email insights in their inbox.
    - Email insights are available for emails sent to Einstein Activity Capture users. Email insights aren’t available for emails sent from Einstein Activity Capture users.
    - When Einstein Activity Capture activities are shared with everyone, reps who don't use Einstein Activity Capture see email insights.
    - If you use Einstein Activity Capture through Performance or Unlimited editions or a Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence license, you can [create custom email insights](https://help.salesforce.com/s/articleView?id=sales.aac_custom_email_insights.htm&release=264.0.0&type=5 "Einstein Email Insights give sales reps critical sales context alongside relevant inbound emails. You can get the most relevant email insights by specifying what to look for in email content.").

If you set up Einstein Activity Capture after Summer ’25, email insights for initial use are generated only for the past 30 days of email. If you migrate Einstein Activity Capture to Sync Email as Salesforce Activity, email insights are generated for the past 90 days of email.

#### See Also

- [Create Custom Einstein Email Insights](https://help.salesforce.com/s/articleView?id=sales.aac_custom_email_insights.htm&release=264.0.0&type=5 "Einstein Email Insights give sales reps critical sales context alongside relevant inbound emails. You can get the most relevant email insights by specifying what to look for in email content.")
- [Differences Between Einstein Activity Capture Editions](https://help.salesforce.com/s/articleView?id=sales.aac_standard_differences.htm&release=264.0.0&type=5 "Einstein Activity Capture Standard is available for users who don’t have Performance or Unlimited editions or a Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence license. Einstein Activity Capture has a few differences depending on which version you use.")