---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cd994ac6dab293a0fcfaff53923fbe3e7b632b1a74dc11bb3c2c601d7b6bb87
title: Run the Automation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_run_automation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_run_automation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21f41dac69ff35d81531da2fd78c0283069f8594c01f9b78df3c8629c7a19c7b
description: Prompt Journey Builder to filter contacts into journeys configured to use this entry event.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Run the Automation

Prompt Journey Builder to filter contacts into journeys configured to use this entry event.

Complete the steps to Confirm Journey Entry

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)

Important In an upcoming release, Contact Data Events aren’t supported. Events and journeys created before this change continues to run without interruption. Use Audiences to admit contacts instead. Learn More.

After setting up your journey, return to your automation to run it. If you’re using a Triggered Automation, this process works only when a new file has been dropped in the specified file location.

1. To start the Fire Event activity, prompting Journey Builder to evaluate contacts for entry, click **Run Once**. After the automation runs the first time, only new contact records are admitted on subsequent runs, depending on Journey Settings.
2. Click **Run Once** again to fire an event each time new data is added to the data extension.

Complete the steps to Define the Automation.

#### See Also

- [Run an Automation from the Overview Page](https://help.salesforce.com/s/articleView?id=mktg.mc_as_run_an_automation_from_the_overview_page.htm&release=264.0.0&type=5 "Start an automation directly from the Automation Studio Overview page with one click.")