---
product: RPA Manager
---

# Defining Rules for Alerts

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Specify the incidents that trigger an alert. Each activated rule be checked while configurations are
deployed.

## Before You Begin

- Ask an organization administrator in Access Management to assign you the required permissions:

  <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Action</th><th>RPA Permission</th><th>Deprecated RPA Permission</th></tr></thead><tbody><tr><td><p>Open the <strong>Alerting</strong> module.</p></td><td><p>RPA Operations Viewer, RPA Operations Manager, RPA Administrator</p></td><td><p>Alerting Open</p></td></tr><tr><td><p>Create, edit, and delete alerting targets and rules.</p></td><td><p>RPA Operations Manager, RPA Administrator</p></td><td><p>Alerting Administration</p></td></tr></tbody></table>

- Appropriate alert targets must exist in the **Alert Target** view.

## Create an Alert Rule

Create a rule to trigger an alert. You can create alert rules for these types of incidents:

- Activity Run Result

  Run result of a single bot task.

- Process Run Result

  Run result of a process execution.

- Bot Status

  Status of the bot.

The created alert rule is active upon saving. You can deactivate alert rules by clicking the
**Deactivate** icon.

1.  In the **Alert Rules** view of the **Alerting** module, click **Create**.

2.  Select the type of the incident to trigger the alert.

3.  Complete the form **Create new <type> rule**.

4.  Click **Save**.

## See Also

- [Alerting Overview](alerting-overview)

- [Creating alerting email templates](alerting-target)
