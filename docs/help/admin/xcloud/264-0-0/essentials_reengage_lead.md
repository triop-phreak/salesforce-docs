---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d242287c4e5ade638b351830522b6ebb9f2cf1bae3b6a67376659b8f54f92b14
title: Re-engage Inactive Leads and Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/essentials_reengage_lead.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.essentials_reengage_lead.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7871b7a6ccf925ab283186986c1c9dbdcef5b7a5b565b5732cc5e34e9d22c35
description: If a lead or customer hasn’t purchased or accessed your product in about 30 days, consider them inactive. This behavior doesn’t mean they’re no longer interested; it’s just time to remind them about your great products and service.
products:
  - Cross Cloud
release: "264"
---
# Re-engage Inactive Leads and Customers

If a lead or customer hasn’t purchased or accessed your product in about 30 days, consider them inactive. This behavior doesn’t mean they’re no longer interested; it’s just time to remind them about your great products and service.

We recommend sending a virtual hello through email. An inactive person probably doesn’t want to be put on the spot with a phone call. Snail mail is more likely to find its way to the recycle bin than the customer’s thoughts. Email is the happy medium of outreach to someone who just needs a nudge. After all, most people check their inbox daily.

A few best practices can speed this email on its way.

- Create an email template to ensure that your message is clear and well thought out. Add a merge field to capture the lead or customer’s first and last name. If you have different audiences, you can make a few email templates. It’s always easier than writing a message to each person from scratch.
- Add the Email Opt Out field to your record page layout. Select it when a lead or contact says they no longer wish to receive communication from you. If you send an individual or mass email to a person with this field selected, the email is not delivered to the addressee.
- Add the Last Activity field to your lead and contact records to show the date and time that you last communicated with your customer.
- Send the email one of three ways

| Problem | Solution | How It's Done |
| --- | --- | --- |
| Don’t have many customers who go inactive? Want to keep a close eye on communications? | One by one | Open the lead or contact, and send the email template from there. |
| Torn between having a large, inactive group or customers but still want oversight into who receives an email? | Manually, in bulk | Pull inactive leads or contacts together in a list view. Filter this list view by the Last Activity field. Select all records in the list view, and send a list email with the template. |
| A little extra effort on the front end saves you time on the back end. | Automatically in bulk | Use Process Builder to send emails weekly, monthly, or quarterly to inactive leads. You create your own process, but you can check out our sample recipe for ideas. |

- **[Create a Process to Re-engage Inactive Leads](https://help.salesforce.com/s/articleView?id=xcloud.essentials_pb_reengage_leads.htm&release=264.0.0&type=5)**  
    You can use Process Builder to email inactive leads when it’s been 30 days since their last communication.

#### See Also

- [Individually Opting Out of Email](https://help.salesforce.com/s/articleView?id=sales.emailadmin_opting_out_individuals.htm&type=5&language=en_US)
- [Turn On Activity Metrics](https://help.salesforce.com/s/articleView?id=sales.aac_activity_metrics_enable.htm&type=5&language=en_US)
- [Work with List Views in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.basics_understanding_list_views_lex.htm&type=5&language=en_US)
- [Email Templates](https://help.salesforce.com/s/articleView?id=sales.email_templates_landing_page.htm&type=5&language=en_US)