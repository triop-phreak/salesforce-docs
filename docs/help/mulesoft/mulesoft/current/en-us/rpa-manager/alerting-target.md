---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: da8dbdf48544eb7f29dcced891a737cd6b7575f36d4de0d0cbebb04b95cf8bc0
title: Creating Alerting Email Templates
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-manager/alerting-target.md
canonical_url: https://docs.mulesoft.com/rpa-manager/alerting-target
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f384df7762d270ab93e393a3404790cafeead91442e151b8d7df970de470a066
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
---
product: RPA Manager
---

# Creating Alerting Email Templates

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Create a template for an email to send as an alert. Address the email to users within RPA Manager or
to other people that must be aware of problems. Use keywords to extract the relevant information
from the incident.

Combine targets to target groups to save time when creating alert rules.

## Before You Begin

- Ask an organization administrator in Access Management to assign you the required permissions:

  <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Action</th><th>RPA Permission</th><th>Deprecated RPA Permission</th></tr></thead><tbody><tr><td><p>Open the <strong>Alerting</strong> module.</p></td><td><p>RPA Operations Viewer, RPA Operations Manager, RPA Administrator</p></td><td><p>Alerting Open</p></td></tr><tr><td><p>Create, edit, and delete alerting targets and rules.</p></td><td><p>RPA Operations Manager, RPA Administrator</p></td><td><p>Alerting Administration</p></td></tr></tbody></table>

## Create Alert Targets

Create a template for an email to send as an alert. Address the email to users within RPA Manager or
to other people that must be aware of problems. Use keywords to extract the relevant information
from the incident.

1.  In the **Alert Targets** view of the **Alerting** module, click **Create**.

2.  Complete the form **Create a new email target**:

    - **Keywords**:

      Click on the **Keywords** icon to add placeholders to the subject or the body of the email.
      The placeholders are filled with the actual values when RPA Manager sends the emails.

3.  Click **Save**.

## See Also

- [Alerting Overview](https://docs.mulesoft.com/rpa-manager/alerting-overview)

- [Defining Rules for Alerts](https://docs.mulesoft.com/rpa-manager/alerting-rule)
