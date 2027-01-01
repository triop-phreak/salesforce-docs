---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8142b4172d1794e5ee93e34f47ae31381367cbc390dcbc9f8d3487aaf89b08b
title: Einstein Recommendations Status Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_personalization_builder_status_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_personalization_builder_status_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fabad5afc9ed4d4fee80a02be8c1d255ea2480f5c63ce55cb766c574abf6a130
description: Einstein Recommendations Status Console monitors the Collect Tracking Code and catalog imports for common implementation errors. View where an error occurred and the details to help resolve the issue. This feature helps ensure that the Einstein Recommendations engine receives the data necessary to power optimal Einstein Recommendations and behavioral triggers for campaigns and journeys.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Recommendations Status Console

Einstein Recommendations Status Console monitors the Collect Tracking Code and catalog imports for common implementation errors. View where an error occurred and the details to help resolve the issue. This feature helps ensure that the Einstein Recommendations engine receives the data necessary to power optimal Einstein Recommendations and behavioral triggers for campaigns and journeys.

Many errors or a spike in errors indicates that something has changed, such as a catalog import failed to import with new products. These changes generate errors in views, carts, and conversions because they don’t match. If there’s an issue to resolve, an alert appears in the status column. To view the error and take steps to fix the issue, click the link in the description column.

The Status Console shows incoming Collect Tracking Code data by call type.

The number of products with errors is limited to 100 SKUs. If you’re experiencing a problem with hundreds of errors, continually check for new errors because you aren’t notified when there’s an increase in errors or decrease in traffic.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip We recommend that you review error rates on a weekly or monthly basis.

- **[Configure Einstein Recommendations Error Email Notifications](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_configure_pb_error_email_notification.htm&release=264.0.0&type=5)**  
    Set up and enable email notifications in case Collect Tracking Code stops working in Einstein Recommendations.