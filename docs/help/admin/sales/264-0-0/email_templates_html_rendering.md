---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5dff4adda6471654321a442e39e6c3c68ccf6e9df75b872052a0e36d7486c33
title: Render HTML Tags in Outlook
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_templates_html_rendering.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_templates_html_rendering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abdd03c0962d819e3cb209be85a162e644820b3ba52b53011013dfade51f89ec
description: You can use HTML tags in Lightning email templates and in templates created with Email Template Builder. Make sure that the content you add appears correctly in emails viewed in Outlook.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Render HTML Tags in Outlook

You can use HTML tags in Lightning email templates and in templates created with Email Template Builder. Make sure that the content you add appears correctly in emails viewed in Outlook.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience for email templates created in Email Template Builder and Email Content Builder</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Account Engagement Lightning App for all Account Engagement editions</td></tr></tbody></table>

In Lightning email templates, you can use HTML anywhere. To use HTML, you add it in Source mode. In Email Template Builder templates, HTML components, rich text components, and custom components use HTML tags.

Don’t mix border and border-width instructions with padding, margin, and height information in `<style>` tags. Instead, combine one, two, or more components into one rich text component in a row, and set the margin to 0 in the rich text Style tab.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important To make sure that your email looks as you intend it to in Outlook, after adding HTML, test it in an email testing tool, such as Litmus. Or try copying and pasting the HTML into a Microsoft Word document to see how the HTML appears.

#### See Also

- [_External Link:_ Rendering, CSS Support & More in Office 365’s Outlook Web App](https://www.litmus.com/blog/mastering-outlook-a-look-back-at-common-rendering-issues)