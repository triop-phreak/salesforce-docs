---
product: API Manager
version: 2.x
is-latest-version: true
---

# Add Instance Alerts in API Manager (Mule Gateway)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Instance alerts in API Manager email recipients when request volume, response codes, response times,
or other conditions cross thresholds you set for an API instance on Mule Gateway. You name each
alert, set severity, choose from [alert types](using-api-alerts), configure time ranges as sliding
windows, and specify email recipients. Policy Violation alerts are unavailable for
[automated policies](../../gateway/latest/policies-automated-overview), and Omni Gateway instances
use [a separate alert workflow](../../gateway/latest/use-api-alerts).

> [!NOTE] This task applies to Mule Gateway runtimes only. To add alerts to instances that use Omni
> Gateway as their runtime, see
> [Using Omni Gateway API Alerts](../../gateway/latest/use-api-alerts).

## Configure an Instance Alert

To add an alert to a Mule Gateway instance:

1.  Navigate to **Anypoint Platform** > **API Manager**.

2.  In **API Administration**, click the instance to which to add an alert.

3.  Click **Alerts** > **Add alert**.

4.  Specify the alert options:

    - **Name**:

      Type an alert name, for example `trial-alert`.

      If adding multiple alerts to the same environment, the alerts must have unique names.

    - **Enabled**:

      The default option is **Enabled**.

      You can delete an alert anytime if not required.

    - **Severity**:

      Select a severity for the alert, for example, **Info**.

    - **Alert type**:

      Select the type of alert to create, (for example, **Request Count**) and provide appropriate
      alert configuration values. For information about alert types, see
      [Instance Alerts](using-api-alerts#api-alerts).

      > [!TIP] In the **For at least** and **consecutive period(s) of** fields, enter a value in the
      > range of 1 - 999999999 to specify the time interval as a
      > [sliding window](https://www.techopedia.com/definition/869/sliding-window).

5.  Select **Recipients**.

    Specify which email addresses receive the email notification.

    The first recipient appears in the email **To** field, and the remaining recipients appear in
    the **CC** field.

6.  Click **Create Alert**.

## See Also

- [Review Alerts Concepts](using-api-alerts)

- [Using Omni Gateway API Alerts](../../gateway/latest/use-api-alerts)
