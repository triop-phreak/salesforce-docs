---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b763d1ec0395191aabeab34b735f610243c7260e7bf5c2c0eb14a206a810522
title: API Objects for Triggered Email Sends
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/triggered_email_scenario_guide_for_developers_objects.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggered_email_scenario_guide_for_developers_objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f03a0295804ad19d975776f627c45d9d1dbc986423d34d2cdc7908059a0497be
products:
  - Marketing Cloud Engagement
---
# API Objects for Triggered Email Sends

Use these API objects when you send triggered emails with Email Studio.

## TriggeredSend Objects

- `TriggeredSendDefinition`

  - : The triggered email interaction

- `TriggeredSend`

  - : An instance of the email being triggered.

- `TriggeredSendCreateResult`

  - : The result of creating a TriggeredSend object.

- `TriggeredSendExclusionList`

  - : Used to exclude subscribers from a send definition.

- `TriggeredSendType`

  - : The triggered send type, represented by a numeric value.

- `TriggeredSendStatus`

  - : The triggered send status, represented by a numeric value.

- `SendClassification`

  - : The send classification of the triggered email interaction.

- `DeliveryProfile`

  - : The record that contains the IP address, domain, header inclusion, and footer inclusion information for the triggered email interaction.

- `SenderProfile`

  - : The record that contains the sender name and address for the triggered email interaction.

## Tracking Objects

- `OpenEvent`

  - : An instance of a subscriber opening an email.

- `SentEvent`

  - : An instance of a subscriber being sent an email.

- `NotSentEvent`

  - : An instance of an email not being sent to a subscriber due to an issue with the subscriber information-for example, the subscriber being unsubscribed.

- `BounceEvent`

  - : An instance of an email bouncing.

- `UnsubEvent`

  - : An instance of a subscriber unsubscribing.

- `ClickEvent`

  - : An instance of a subscriber clicking a link in an email.

- `ForwardedEmailEvent`

  - : An instance of a subscriber forwarding an email message using the Forward-to-a-Friend feature.

- `ForwardedEmailOptinEvent`

  - : An instance of a new subscriber opting in to a mailing list after receiving an email forwarded using the Forward-to-a-Friend feature.

## Related Items

- [Working with Triggered Emails in Email Studio](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggered_email_scenario_guide_for_developers.md)
- [Triggered Email Error Codes](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggered_email_scenario_guide_for_developers_errors.md)
- [Triggered Email Timezone Strings](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggered_email_scenario_guide_for_developers_timezones.md)
