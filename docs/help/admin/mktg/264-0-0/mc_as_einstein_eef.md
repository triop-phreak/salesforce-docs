---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5feaea7b35046ee58caa4ff5a29ee50c7cc538f96f9612ebf83fdfa5b8636dd6
title: Einstein Engagement Frequency in Automation Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_einstein_eef.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_einstein_eef.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 418325b48b09fcbc1bd185103c826953e1cab7ac397c436342d367d1cf038e6e
description: Use Einstein Engagement Frequency (EEF) in a Send Email activity in a bulk or batch send to maximize engagement rates and reduce unsubscribes. A segment is based on saturation levels to avoid sending contacts too few messages or too many. EEF automatically segments your contacts at send time based on their individual saturation levels.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Einstein Engagement Frequency in Automation Studio

Use Einstein Engagement Frequency (EEF) in a Send Email activity in a bulk or batch send to maximize engagement rates and reduce unsubscribes. A segment is based on saturation levels to avoid sending contacts too few messages or too many. EEF automatically segments your contacts at send time based on their individual saturation levels.

You choose the most meaningful segments for your activities. Choosing all segments prevents EEF from providing effective results. The segment types are saturated, on target, undersaturated, and almost saturated. Almost-saturated subscribers are three messages away from being saturated.

- Engagement frequency metrics are derived from the past 28 days’ of data.
- Only commercial emails are analyzed. Transactional and test sends aren’t included.
- The audience in your business unit must receive at least five variants of your email messaging over a 28-day period. A variant is defined as an email sending pattern, sending email to subscribers in at least five different intervals.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example You’re ready to send a promotion inviting customers to browse new seasonal merchandise. You select all saturation levels, except saturated. When you send a bulk email, EEF excludes all saturated contacts so that the right customers receive the email. This exclusion helps prevent the saturated contacts from getting message fatigue and unsubscribing.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example You have daily promotions for limited time offers. To maximize engagement, you decide to send emails twice daily. You schedule an email to be sent in the morning to undersaturated, on-target, and almost-saturated contacts. You send a second email in the evening only to undersaturated contacts because they’ve received less that their optimal number of messages.

[1](#fntarg_1)

[1](#fnsrc_1) Rights of ALBERT EINSTEIN are used with permission of The Hebrew University of Jerusalem. Represented exclusively by Greenlight.