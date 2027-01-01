---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 358abded9e1eeeafad91ee0fd868b6140633403666c7186ab19197913adcf3d4
title: Check Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_check_compliance.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9303efa8506d662b3011521063f8dfa42ba668fe7613ae70986678383a56f4ea
description: Monitor the fulfillment or violation of your service level agreements (SLAs) and regulatory requirements. In the Compliance Center, define the risks, obligations, and controls that represent your rules, and then check every case in your event logs against them.
release: "264"
---
# Check Compliance

Monitor the fulfillment or violation of your service level agreements (SLAs) and regulatory requirements. In the Compliance Center, define the risks, obligations, and controls that represent your rules, and then check every case in your event logs against them.

The Compliance Center monitors whether your processes fulfill or violate service level agreements (SLAs) and regulatory requirements. You define compliance items—risks, obligations, and controls—once, and then apply controls to your event logs so that compliance checks run automatically across every case. Apromore records violations and shows them on the Violations page and in dashboards. The Compliance Center is an add-on feature, available only if you have the corresponding license.

Compliance items come in three types:

- **Risks**—potential events that can keep the business from meeting its compliance or regulatory objectives, such as a payment to a sanctioned individual.
- **Obligations**—duties from SLAs or regulatory requirements to fulfill, such as disbursing a payment within 12 hours.
- **Controls**—manual or automated actions that mitigate risks and ensure obligations are met. Controls are required to run a compliance check. Risks and obligations are optional.

## Compliance Tasks

Follow these tasks in order to set up and act on compliance checks:

1. [Create Risks, Obligations, and Controls](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_create.htm&release=264.0.0&type=5 "Create the compliance items that represent your rules. A control defines the rule that checks; risks and obligations describe the objectives a control supports.")—define the risks, obligations, and controls that represent your rules.
2. [Run a Compliance Check](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_run.htm&release=264.0.0&type=5 "Operationalize a control by assigning it to an event log. creates a compliance rule and checks every case in the log automatically.")—assign a control to an event log to check every case against it.
3. [View Compliance Results](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_results.htm&release=264.0.0&type=5 "See compliance check outcomes in a dashboard widget. Compliance results are available as a tile, a table, or a chart.")—see compliance check outcomes in a dashboard tile, table, or chart.
4. [Investigate Violating Cases](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_investigate.htm&release=264.0.0&type=5 "The Violations page lists every case that failed a compliance check. Open a violation to see why the case failed.")—open a violation to see why a case failed a check.

Manage your compliance items with these related tasks:

- [Manage Compliance Item States and Fields](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_states_fields.htm&release=264.0.0&type=5 "Track each compliance item through its lifecycle with states, and extend items with custom fields.")—track compliance items through their lifecycle and extend them with custom fields.
- [Link and Share Compliance Items](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_link_share.htm&release=264.0.0&type=5 "Link compliance items to the logs, models, and model elements they govern, and share them with other users or groups.")—link compliance items to logs and models, and share them with users or groups.
- [Generate a Report and Delete Compliance Items](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_report_delete.htm&release=264.0.0&type=5 "Generate a compliance report of the logs and models linked to a compliance item, and delete compliance items that you no longer need.")—generate a compliance report or delete compliance items.