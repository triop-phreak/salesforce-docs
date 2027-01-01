---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05b534d9c1cc02bc2515ee0fe69665cdf332138fe29587cfaceb0c9219dbf0ca
title: Email Overview Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_email_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_email_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fddf4842141e2fb891d882e040b29c3ae339a965a5e36ad45c73145fabc24ca8
description: Get a high-level overview of your email campaigns, such as the number of emails sent, the open rate, delivery and engagement, and the top- and bottom-performing journey emails.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Email Overview Dashboard

Get a high-level overview of your email campaigns, such as the number of emails sent, the open rate, delivery and engagement, and the top- and bottom-performing journey emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports and Intelligence Reports Advanced</td></tr></tbody></table>

You can filter the email overview dashboard by:

- Send date
- Business unit
- Campaign

After you select the filters, click **Apply**. Each section in this dashboard has a **View More** button that takes you to the corresponding dashboard for more details.

The email overview dashboard contains these sections:

- Delivery — Get a snapshot of how your email campaigns are performing in terms of sends and bounce rate.
    - Sends — A graph that shows the number of emails sent within the filtered time period.
    - Bounce Rate — A graph that shows the percentage of emails that didn’t reach the intended recipient.
    - Timeline Graph — A graph that shows sends and bounce rates over time.
- Engagement — An overview of how your email campaigns are performing in terms of email opens. Open related measurements may not accurately reflect engagement. [Tell me more](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_marketing_cloud_email_privacy.htm&language=en_US).
    - Open Rate — The percentage of emails opened within the filtered time period.
    - Click to Open Rate — The rate of unique clicks to unique opens. This rate indicates how effective the email message, design, and content performed, and whether it encouraged the recipient to act.
    - Delivery & Engagement Timeline — A graph that shows the open rate and the click-to-open rate.
- Email Performance — Your email performance data.
    - Conversion Funnel — Provides insight into the success of your email campaigns.
    - Engagement Distribution — Your top 10 emails shown in a bubble chart. The x axis represents the open rate and the y axis represents the click to open rate. An optimum email has the following traits:
        
        - A high number of sends — The larger the bubble, the higher number of sends.
        - A high open rate and a high click-to-open rate appear at the top right corner of the graph.
        
        The least desirable result is a large bubble in the bottom left corner of the graph because it indicates a high send rate with a low open and click-to-open rate.
- Journey Performance by Email–Journey performance data. Only available if you have Journey Builder enabled in your account.
    - Top five journeys–The top five email journeys by open rate.
    - Bottom five journeys–The bottom five email journeys by open rate.