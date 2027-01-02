---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7170665faf3689d2df53d39250e391b8ae8686c6c4f98be1bfaf6274184bd442
title: Configuring Application Alerts
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-config-app-alerts.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-config-app-alerts
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3ed670917808f217748ffd1279f0ddd77955b3336b52ba07028cc88d2ce6e9ba
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Configuring Application Alerts

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

_Alerts_ indicate whether an app is behaving as expected. You can create alerts in
[Runtime Manager](https://docs.mulesoft.com/runtime-manager/alerts-on-runtime-manager) for applications deployed to
CloudHub 2.0.

You can also create basic alerts in Anypoint Monitoring that focus on application metrics such as
message count and CPU utilization. See the Anypoint Monitoring documentation for more guidance on
[creating basic alerts](https://docs.mulesoft.com/monitoring/alerts-hf).

## Rate Limits on Alerts

Anypoint Platform enforces rate limits that determine how often an alert is triggered and prevent
excessive emails from being sent. The rate limit is one alert notification email sent every 2.5
seconds per organization.

This limit is enforced by a combination of organization, environment, alert (name or ID), and
application.

## Before You Begin

- Ensure that your default environment (defined in your profile) has Read Application permissions.

## Create a Custom Alert

In Runtime Manager, bind the custom notification to an alert:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  In the navigation menu, click **Alerts**.

3.  Click the blue plus icon (**+**) to create a new alert.

4.  In the **Create an Alert** page, configure your custom alert and click **Submit**:

    Name

    Enter a meaningful name for the custom alert.

    Severity level

    Select the severity level to apply to the alert:

    - **Critical**

    - **Warning**

    - **Info**

    Source

    Select **Applications** for the alert source.

    Application type

    Select **CloudHub 2.0 and RTF Applications**.

    Applications

    Select the application that contains the flow that you configured to trigger a custom alert.

    Condition

    Select one of the following:

    - Deployment success: An app deploys and runs

    - Deployment failure: An app cannot deploy. Note that this condition is triggered only for
      failures and not when the app is stuck in a deployment loop.

    Subject

    Enter the subject line to include in the notification email.

    Message

    Enter the custom message to include in the notification.

    Recipients

    Enter the email addresses for notification recipients.

    You can use variables in the alert **Subject** and **Message** fields. For information about
    using variables in alerts, see
    [Alert Variables](https://docs.mulesoft.com/runtime-manager/alerts-on-runtime-manager#alert-variables).

When you trigger the alert, the specified recipients receive an email with the custom message you
added to the app.

## See Also

- [Configuring Alerts in Anypoint Monitoring](https://docs.mulesoft.com/monitoring/alerts-hf)
