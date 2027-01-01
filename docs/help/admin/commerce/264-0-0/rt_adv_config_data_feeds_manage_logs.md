---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f55f4431a2055d4a029d19e38613b5f601aa6e73213e6645aceb3df8dcffd21
title: View Feed Logs in Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_manage_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2604bbd0bfbc87b2ce33ded4528c47aaf5b3da1ecb9d52b47454b46e5ed38fed
description: Quickly identify the success of Point of Sale data feeds by using feed logs. When you review feed logs, you can begin troubleshooting issues. The feed logs page shows the runs for each feed and their status.
products:
  - Commerce
release: "264"
---
# View Feed Logs in Point of Sale CMS

Quickly identify the success of Point of Sale data feeds by using feed logs. When you review feed logs, you can begin troubleshooting issues. The feed logs page shows the runs for each feed and their status.

## View a List of Feed Logs

1. In CMS, go to **Feeds** | **Feed Logs**.
2. From **Feed Type**, select the type of feed files you want to see.
3. (Optional) Select the number of logs that you want to see per page with the dropdown in the upper right of the page.
4. (Optional) Click the blue download icon next to the feed file that you want to download. ![A screenshot shows a list of data feed logs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_logs_log_list.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Point of Sale retains logs for a maximum of 10 days, giving you access to logs within that time frame. However, you can download a feed only within seven days of processing, because Point of Sale archives processed feeds for seven days.

## View Feed Errors

COMPLETED under the Status column indicates that a feed ran successfully. A red icon marks failed feeds.

To view feed errors:

1. Click the red icon to view the feed errors.
2. The window shows information about the error including a stack trace. For product full feed uploads, the window lists the row number, record ID, affected column, and invalid value for each error.![A screenshot shows an example of a data feed error log.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_product_logs_errors.png)

## Diagnose Logs with No Error Details

If there are no error details, verify that you stripped the currency code from prices (see [Transformations & Regular Expressions](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_regx.htm&release=264.0.0&type=5 "Point of Sale data mapping uses transformations and regular expressions so you can get values in the correct formats. Use transformations such as applying arithmetic operations, formatting text, and converting date and time values. Regular expressions use patterns to find and replace strings to refine your data mapping.")).