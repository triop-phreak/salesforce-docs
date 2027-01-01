---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3429279218921c6d9ad677f528c63f2eb8553c22d59ed3c1a85c0b568d5ecb7
title: Leads FAQs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/faq_leads.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.faq_leads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66ec7ff61e46828e6245a2cdc70cc12701e21a55f22cdce6c8c40edebb3518ae
description: Find answers to common questions about leads.
products:
  - Sales Cloud
release: "264"
---
# Leads FAQs

Find answers to common questions about leads.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Pro Suite</strong>, and <strong>Developer</strong> Editions with Sales Cloud</td></tr></tbody></table>

- **[What Is a Lead?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_what_is_a_lead.htm&release=264.0.0&type=5)**  
    Leads are people who are interested in your product and service. Converting leads to loyal customers provide success within a business. By managing your leads in a systematic and structured way, you can increase both the numbers of leads you generate and how many leads you convert.
- **[What are the advantages of using leads?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_what_is_the_advantage.htm&release=264.0.0&type=5)**  
    Using leads allows your company to maintain two separate lists - one for prospective customers and one for existing customers. You can store your prospects as leads, and then when a lead becomes qualified, you can convert it to an account, contact, and, optionally, an opportunity.
- **[Can I automatically email leads that come from my website?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_can_i_automatically.htm&release=264.0.0&type=5)**  
    Yes. You can create auto-response rules to email these prospects using templates that vary based on criteria that you set up.
- **[Can I capture leads from multiple web pages?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_can_i_capture.htm&release=264.0.0&type=5)**  
    Yes. Insert the generated HTML code into the web pages from which you want to capture leads. Whenever someone submits information on any of those web pages, a lead is created.
- **[Can I convert existing accounts or contacts into leads?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_can_i_convert.htm&release=264.0.0&type=5)**  
    No. As an alternative, create an opportunity for the account or contact. If you prefer to use a lead, create a report containing the accounts or contacts you want to convert into leads, export them, and then import them as leads.
- **[How are lead fields mapped to other fields during conversion?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_how_are_lead.htm&release=264.0.0&type=5)**  
    When you convert a lead, data in standard lead fields is transferred into standard account, contact, and opportunity fields. For custom lead fields, the data is mapped to custom account, contact, and opportunity fields as specified by your admin.
- **[How can I be sure that leads aren’t lost?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_how_can_i_be_sure.htm&release=264.0.0&type=5)**  
    The daily limit for Web-to-Lead requests is 500. If your organization exceeds its daily Web-to-Lead limit, the Default Lead Creator (specified in the Web-to-Lead setup page) receives an email containing the additional lead information.
- **[How can I tell which of my leads are new?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_how_can_i_tell.htm&release=264.0.0&type=5)**  
    When a lead is assigned to you, either manually transferred, imported, or generated from the web, the lead is marked as “Unread,” that is, it has a check mark in the Unread column on leads list views.
- **[How can our webmaster test the Web-to-Lead page?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_how_can_our_webmaster.htm&release=264.0.0&type=5)**  
    Add the following line to your Web-to-Lead page code if you want to see a debugging page when you submit the form. Don't forget to remove this line before releasing the Web-to-Lead page on your website.
- **[How many leads can we capture from our website?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_how_many_leads.htm&release=264.0.0&type=5)**  
    In Professional, Enterprise, Unlimited, Performance, and Developer Edition organizations, you can capture up to 500 leads in a 24-hour period.
- **[What happens when I convert leads?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_what_happens_when.htm&release=264.0.0&type=5)**  
    When you convert a lead, Salesforce creates an account, contact, and optionally an opportunity, using information from the lead you’re converting.
- **[What if my company reaches the limit for web-generated leads?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_what_if_my_company.htm&release=264.0.0&type=5)**  
    The daily limit for Web-to-Lead requests is 500. If your company generates more leads than the maximum allowed, the Default Lead Creator (specified in the Web-to-Lead setup page) receives an email containing the captured information. Contact Customer Support if your company wants to generate over 500 Web-to-Lead requests per day.
- **[What status is assigned to web-generated leads?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_what_status_is.htm&release=264.0.0&type=5)**  
    All new web leads are marked with a status equal to the “default status” that your administrator selects when editing the Lead Status picklist values
- **[Who owns new web-generated leads?](https://help.salesforce.com/s/articleView?id=sales.faq_leads_who_owns_new.htm&release=264.0.0&type=5)**  
    Your administrator can create a lead assignment rule to determine how web leads are automatically assigned to different users or queues.