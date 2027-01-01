---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 234902c9f653505e699373fb5eca88d7a581cc384e2143ec66cd41e5c3cfb955
title: Managing Payment Activity from the Payments Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_monitor_workspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_monitor_workspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba5b88a952fd86f09d2546d7629621b8c6b66ca8c487bdbd0231270c3bd402df
description: Monitor payment events in one place. Use the Payments workspace to view transaction activity, track the payment source, and capture and refund payments.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Managing Payment Activity from the Payments Workspace

Monitor payment events in one place. Use the Payments workspace to view transaction activity, track the payment source, and capture and refund payments.

To focus on specific transactions, filter the workspace using the default list views. All list views are private, so you see only your version of the list. Updates that you make are visible only to you. You can modify and delete the default views, except All Payments. You can also create your own list views, which are saved under the Custom section.

![Payments workspace showing the All Payments view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/payments_workspace.png)

Many Salesforce products accept payments as part of their business solutions, but each integration is unique. To see which apps are using Payments, each workspace entry lists details, such as the initiating source application, channel, and Salesforce object. You can also access the Payment Initiation Source record. Filter, sort, and take action on a payment record based on these source attributes. Admins of other Salesforce products and partners can also use the workspace to view and manage payment records, control who sees payment records, and run payment reports.

If you don't see the payment initiation source fields in the list view, add them using the list view controls. A list view can have up to 15-columns.

- **[Add Payment Source Information to the Payment Details Page](https://help.salesforce.com/s/articleView?id=commerce.payments_add_source_to_pdp.htm&release=264.0.0&type=5)**  
    As of Spring ’25, you can view the origin of a payment on the payment intent record. If you’ve been using Payments before the Spring ’25 release, you can add the Source section to the record page to capture the information.