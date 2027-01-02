---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 490c13d26818f5b9eed76ef965c6704a4f4e6a061afa1c6b2265df7bb9590549
title: Journey Builder Glossary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/glossary.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/glossary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e3f3da72a4261b5853559c1a28c6504826b0cbd37d3586ac272ea3261a0738a
products:
  - Marketing Cloud Engagement
---
# Journey Builder Glossary

- Activity

  An activity is an action, decision, or data update component in a journey.

- Administrator

  A user whose account is provisioned with administration privileges. Administrators have access to the Event Administration page.

- App Switcher

  The navigation items in the top pane of the web interface.

- Audit Log

  A journey audit log contains a record of a journey and all of its versions. Marketers use this information to monitor ongoing campaigns, identify opportunities for improvement, and troubleshoot issues. Retrieve the log via the API to see history about creating, modifying, activating, stopping, and deleting a journey.

- Canvas View

  The graphical user interface (GUI) which a marketer uses to create and configure journeys within Journey Builder.

- Channel Address Priority

  For each journey (version), you can define a primary and secondary email for a contact instead of the default email. The `defaults` property on the Journey object contains an ordered list of email expressions that determine which email address to use as the default, starting with the first expression.

- Contact

  A proprietary data format that represents a person, also known as a subscriber or customer. A contact is typically the source of the entry event that invokes a journey.

- Custom Activity

  A type of Activity in Journey Builder which has been developed by non-Salesforce engineers and is configured to operate within the Journey Builder Engine and be added via the Journey Builder Canvas.

- Custom Entry Event

  A type of Entry Event in Journey Builder developed by non-Salesforce engineers and configured to operate within the Journey Builder Engine. Once implemented, marketers configure Entry Events using the Journey Builder Canvas.

- Data Binding

  A proprietary language construct that marketers and developers can use to associate I/O for each component of the journey to provide it context and to provide subsequent components with information they require to operate successfully. Data Binding for Journey Builder uses the Mustache template language syntax. In the Journey Builder UI, data bound to a journey is called event data.

- Data Extension

  A table within the application database used to contain app data. In most cases, data stored in a data extension relates to a Contact/Subscriber, but it doesn't belong in the subscriber profile and preference attributes.

- Entry Event

  An entry event is a marketer-defined set of conditions that prompt a journey to run, marking the starting point for a journey. Marketers place entry events on the Journey Builder canvas. Entry events operate by detecting a user-initiated or administrator-defined event from inside or outside of Marketing Cloud Engagement. When the Event they are configured to detect is broadcast and all filter criteria are satisfied, the journey starts.

- Event API

  The Event API is a RESTful API resource used by developers to provide contacts to Entry Events for Journey Builder.

- Event Definition Source (also known as Event Data Source)

  An Event Definition Source is a Data Extension that has specific fields added to it as a log of events. These Data Extensions are then associated with an Entry Event in Journey Builder to define the event source. Their secondary purpose is to provide historical analytic data.

- Event Properties

  Event Properties are information, such as ContactID, associated with an Event and passed on to a journey.

- Filter (also known as Contact Filter)

  A Filter is a set of configurable criteria that defines an expression to validate whether or not the associated journey(s) should occur. These criteria are then tested against the account’s contact configuration for boolean evaluation.

- Fire Event Activity

  The Fire Event Activity is a custom Automation Studio Activity that allows marketers to inject large batches of Contacts into Journey Builder. Fire Event is found in the Automation Studio application, which is available under the Journey Builder node in the App Switcher.

- Goal

  A Goal is marketer-configurable outcome that is designed within a journey on the Journey Builder canvas.

- Interaction Service

  The Interaction Service is a REST API resource used by developers to create, update, read, delete, publish, and stop journeys in Journey Builder.

- Journey

  A journey (sometimes called interaction) is the foundation for a campaign that is defined by a marketer using the Journey Builder canvas. A journey is composed of an entry event, a filter, activities, and, optionally, a goal.

- Journey Specification

  This is a JSON (JavaScript Object Notation) representation of a journey. The Journey Builder engineering team uses this format to manage journeys while a marketer is authoring, and we expose this format for use by developers in the Interaction Service.

- Legacy Platform

  The Legacy Platform refers to the custom component framework for creating custom entry events and custom activities in Journey Builder prior to the Journey Specification and Interaction Service introduced in August 2014.

- Platform V1

  Platform V1 refers to the custom component framework for creating custom events and custom activities in Journey Builder that uses the Journey Specification and Interaction Service. Platform V1 was introduced in August 2014.

## See Also

- _Salesforce Help_: [Journey Builder Activities](https://help.salesforce.com/articleView?id=mktg.mc_jb_canvas_activities.htm)
- [Journey Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/getting-started-spec.md)
- _Salesforce Help_: [Contact Builder](https://help.salesforce.com/articleView?id=mktg.mc_cab_contact_builder.htm)
- [Data Binding](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/how-data-binding-works.md)
- [Mustache Template Language](https://mustache.github.io/)
- _Salesforce Help_: [Journey and Contact Data](https://help.salesforce.com/articleView?id=mktg.mc_jb_journey_contact_data.htm)
- _Salesforce Help_: [Contact Event Entry Source](https://help.salesforce.com/articleView?id=mktg.mc_jb_entry_events.htm)
- _Salesforce Help_: [Entry Event Administration](https://help.salesforce.com/articleView?id=mktg.mc_jb_entry_source_administration.htm)
