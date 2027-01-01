---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a226c43042ffe87c8960afe597ec8d34f1938d3275e8d4df526e13f94e7c5e1
title: Salesforce Payments Monitoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_reports_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_reports_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 311ba830692ae2410603f63c67e913a6b27a1db3fc5bc7b63cbf2e16b81a716c
description: You can view payment activity using the Payments Workspace, reports, and event notifications. From the Payments Workspace, view each payment record, and see details such as the payment intent ID, the status, and payment method. To analyze the financial health of your business, use Payments reports. The variety of reports lets people in your company view payment data in the way that's most useful to them. You can customize the reports provided or create your own. Stay informed of Payments operations by subscribing to Payments event notifications.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Salesforce Payments Monitoring

You can view payment activity using the Payments Workspace, reports, and event notifications. From the Payments Workspace, view each payment record, and see details such as the payment intent ID, the status, and payment method. To analyze the financial health of your business, use Payments reports. The variety of reports lets people in your company view payment data in the way that's most useful to them. You can customize the reports provided or create your own. Stay informed of Payments operations by subscribing to Payments event notifications.

- **[Managing Payment Activity from the Payments Workspace](https://help.salesforce.com/s/articleView?id=commerce.payments_monitor_workspace.htm&release=264.0.0&type=5)**  
    Monitor payment events in one place. Use the Payments workspace to view transaction activity, track the payment source, and capture and refund payments.
- **[Payments Timeline to Track Processing](https://help.salesforce.com/s/articleView?id=commerce.payments_timeline.htm&release=264.0.0&type=5)**  
    The payment timeline provides a view of key events that occur during a transaction’s lifecycle. Use it to evaluate your business operations. You can access the timeline from each payment intent record in the Salesforce Payments Workspace.
- **[Capture and Refund Payments from the Payments Workspace](https://help.salesforce.com/s/articleView?id=commerce.payments_workspace_actions.htm&release=264.0.0&type=5)**  
    Capture and refund credit card purchases from the Payments workspace, instead of going to the payment gateway's dashboard. For example, you can manually capture payments, or process courtesy refunds outside of the return time frame. The available action is determined by the payment status. You can only take actions on payments processed by Stripe or Adyen.
- **[View Payment Charts from the Payments Home Page](https://help.salesforce.com/s/articleView?id=commerce.payments_customize_app_home.htm&release=264.0.0&type=5)**  
    You can customize the Home landing page to display charts that show a snapshot of your payments activity. You can access the entire report directly from the chart.
- **[Generate B2C Payment Records in the Payments Workspace](https://help.salesforce.com/s/articleView?id=commerce.payments_ecom_records_ingestion.htm&release=264.0.0&type=5)**  
    Centralize all payment activity, including payments from B2C storefronts, in the Payments Workspace. To make B2C payments accessible, create a merchant account in the Payments app that is linked to an existing B2C merchant account associated with Stripe. This account consumes payment data from Stripe and generates payment intents listed in the Payments Workspace. You can distinguish B2C, B2B, or D2C payment intents based on the associated merchant account.
- **[View Financial Activities from Payments Reports](https://help.salesforce.com/s/articleView?id=commerce.payments_view_reports.htm&release=264.0.0&type=5)**  
    To view payment activity related to your merchant account, Salesforce Payments provides reports. You can examine payment data in various combinations and share financial insights with others. You can choose which reports to display on the Payments app Home page. All reports are localized so that labels show in your org’s language. To automate payment operations, configure notifications for specific payments events.
- **[Customize a Payment Report](https://help.salesforce.com/s/articleView?id=commerce.payments_report_types_in_setup.htm&release=264.0.0&type=5)**  
    You can customize a payment report type or create your own. A report type specifies the records and fields that the report uses. The report displays only the records that meet the criteria defined in the report type.
- **[Payments Event Notifications](https://help.salesforce.com/s/articleView?id=commerce.payments_event_notifications.htm&release=264.0.0&type=5)**  
    To ensure smooth operation, get notified of Payments platform events as a transaction goes through its lifecycle. Events can include payment authorizations, captures, and refunds.