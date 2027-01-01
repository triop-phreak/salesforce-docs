---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d85d9392b18d941b48c8f39f48f4a3d1d92aef34946375b1394a6062cca9be2
title: Use a Smart Capture Form in Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_cp_use_a_smart_capture_form_as_a_journey_builder_entry_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_cp_use_a_smart_capture_form_as_a_journey_builder_entry_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 991be92ce76e6f1334f17ae1d3a85530b0685916cedc4d1be986fdeb4532c07f
description: You can initiate activities after someone submits a Smart Capture form on a landing page. For example, send a confirmation email or add the person as a lead or contact in Sales Cloud. You can add a Smart Capture form only to a multistep journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Use a Smart Capture Form in Journey Builder

You can initiate activities after someone submits a Smart Capture form on a landing page. For example, send a confirmation email or add the person as a lead or contact in Sales Cloud. You can add a Smart Capture form only to a multistep journey.

If your journey includes an email, before you activate the journey, complete the email's Content Detective and Validation steps. Use each Smart Capture form one time per journey.

1. Create a landing page that contains a Smart Capture form block.
2. In Journey Builder, create a multistep journey.
3. Select the CloudPages entry source, and drag it to the entry source target.
4. Define the entry source.
    1. Click the entry source icon.
    2. Select the form from the list, and then click **Next**.
    3. Review the summary, and then click **Done**.
5. Drag in other activities and controls to configure the journey.

If you’re using a Smart Capture form as a trigger event, configure the re-entry step, and the default channel address in the journey’s settings.