---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c2aa3397d554ae0720b982a50737f24d3ce36490d8e5410d9c38da7a1934799
title: Connect Your Account to Momentum
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_setup_your_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_setup_your_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e63f6699dfbbc7160578c2ba5b0755b4284eeffa93a36638614bb8251ff8d2a8
description: Momentum is Salesforce’s native AI conversation intelligence tool. It eliminates manual data entry by automatically syncing calendars, capturing emails, and recording calls to translate key signals, such as budget updates or competitor mentions, into recommended actions. Momentum streamlines workflows across the entire revenue team. Sales reps save time on logging details, managers can coach by using actual call transcripts, and leadership gains evidence-based pipeline visibility.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Connect Your Account to Momentum

Momentum is Salesforce’s native AI conversation intelligence tool. It eliminates manual data entry by automatically syncing calendars, capturing emails, and recording calls to translate key signals, such as budget updates or competitor mentions, into recommended actions. Momentum streamlines workflows across the entire revenue team. Sales reps save time on logging details, managers can coach by using actual call transcripts, and leadership gains evidence-based pipeline visibility.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94160e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94160e40 ">To access Momentum:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94160e40 ">
              <p>Enable Conversation Capture and Intelligence </p>
              <p>OR </p>
              <p style="margin-bottom:0;">Enable Premium Conversation Capture and Intelligence </p>
            </td>

          </tr>
        </tbody>
      </table>

After your Salesforce admin sets up Momentum, you also have a few setup steps to complete before you can start using Momentum. If your Salesforce admin set up Momentum with global authorization, your admin connects to your activity accounts, such as Google Workspace™ or Zoom, on your behalf. However, you must accept the Momentum terms of service before you can start capturing data. If your admin set up Momentum with user authorization, you must accept the Momentum terms of service and connect your own activity provider accounts to Momentum.

If you’re already set up and want to see where Momentum data appears across all of Salesforce, see [Explore the Power of Momentum Data](https://help.salesforce.com/s/articleView?id=sales.mci_where_data_appears.htm&release=264.0.0&type=5 "Momentum delivers the insights and recommendations that you need for your next customer conversation. When you set up Momentum, you get Momentum data capture, analysis, and insight features out of the box. You also get Momentum data throughout the Salesforce platform when you set up premium productivity boosting tools, including Forecasting, Executive Briefs, Call Coaching, and Prospecting. Review all the places Momentum data appears across Salesforce.").

1. From your personal settings, use Quick Find to search for and select **Momentum Accounts**.
2. Accept the terms of service.
    
    ![You must accept the terms of service before you can use Momentum.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_setup_your_account__accept_terms.png)
3. Connect your calendar. In addition to syncing events, the connection to your calendar is required to record video calls. If your Salesforce admin set up Momentum with global authorization, skip this step. The admin has connected the accounts on your behalf.
    
    ![From your Personal Settings, find the Momentum Accounts to connect your calendar.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_connect_your_calendar.png)
4. When your calendar connects, tabs appear for each available video call platform. Confirm that the one associated with your calendar, such as Google Meet, is connected.
5. If available, click the tab for Zoom and connect your accounts.
    
    ![If you have Zoom or other video providers, you must connect your accounts unless your Salesforce admin set up Momentum with global authorization and is managing the connections on your behalf.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_connect_to_zoom.png)
6. (Optional) Add email addresses to exclude capturing data associated with them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note When you’re setting up, check all app tabs on the Momentum Accounts page. It’s possible that your Salesforce admin set up Momentum with a mix of authorization types, which means you manage the connection to some, but not all, apps. For example, the admin might have set up the connection to your activity platform (Google or Microsoft) with global authorization and set up Zoom with user authorization. In this situation, your Salesforce admin manages the connection to your calendar on your behalf but you need to connect directly to Zoom.

When you add email addresses to your excluded addresses list, events, emails, and video calls with those addresses aren’t added to the activity timeline of the related Salesforce records. Events aren’t added to the Salesforce calendar or synced between your Salesforce and connected account.

Your Salesforce admin has additional data exclusion options. They can:

- Exclude events, emails, and videos based on email address and domain
- Exclude private calendar events
- Exclude emails based on keywords and sensitive content

For more information on what’s excluded from your configuration, talk to your Salesforce admin.