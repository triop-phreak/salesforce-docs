---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1f7374b62457583fca9f2adadd2db6fb19e9e63529fce67aaca63e80309535c
title: Work with Related Lists on Records in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_understanding_related_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_understanding_related_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3ede477df60cbb4757d92662410f601fb8923bcf8309a63844910693e76b442
description: On Salesforce records, links and details for associated records are grouped within related lists. Some related lists let you perform common tasks for the related object, like create records or attach files.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Work with Related Lists on Records in Salesforce Classic

On Salesforce records, links and details for associated records are grouped within related lists. Some related lists let you perform common tasks for the related object, like create records or attach files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions</td></tr></tbody></table>

For example, the Lead record offers a number of related lists, including Open Activities, which lists open activities and key activity fields. On this related list, you can create a new task, a new activity, or a new meeting request. When a task related to the lead is closed, a link to that task appears in the Lead record’s Activity History related list, which displays the same key fields as Open Activities, and offers other common tasks.

![Related List](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/basics_related_lists.png)

It’s easy to arrange and access related lists. Here’s how.

- Scroll the page to find the related list you need (1).
- If related list hover links (2) are enabled in your organization, click a link to view the list in a pop-up.
- Click **Customize Page** (3) to select and arrange the available related lists you want to see.

The related lists you can view and use depend on:

- Your user permissions
- User interface and page layout customizations made by your Salesforce administrator
- Personal customizations you can make