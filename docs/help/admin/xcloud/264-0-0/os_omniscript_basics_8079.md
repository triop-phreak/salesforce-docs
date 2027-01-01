---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86e772b77d6cd69f18d1a56e7758ca8d1a3479abf405198c6006723e32459ef9
title: Understand Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscript_basics_8079.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_basics_8079.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a16642e09f4faf6c3266e658f4528fe815bc249d5446e021448a65c9b946aa25
description: An Omniscript guides users through complex processes with fast, personalized, and consistent responses.
products:
  - Omnistudio
release: "264"
---
# Understand Omniscripts

An Omniscript guides users through complex processes with fast, personalized, and consistent responses.

For example, create an Omniscript to guide:

- A customer service agent to add a customer
- An insurance agent to update a policy
- An end user to complete a self-service interaction such as troubleshooting

You can create a guided interaction to match the flow of your process. Omniscript is a declarative scripting tool, meaning you create it with clicks, not code. To create the structure of an Omniscript, you drag different types of elements to:

- Add actions such as extract data or send an email
- Group items together by creating a step or displaying a list of items the customer can select from
- Create a function such as a formula
- Add input fields and lookups for the user to enter data
- Refine the display by using a headline or text block
- Create branches that dynamically adjust the controls and enable or disable steps depending on choices the user makes in the guided process
- Configure calculations and messages that provide immediate feedback and error checking to the user

Templates control both the style and appearance of Omniscripts. You can customize whether your guided interaction has a horizontal or vertical mode, branding, and any other aspects you wish to change.

![Templates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/templatesomniscripts.png)

You can launch an Omniscript from anywhere, including:

- An action button such as the one shown here on the account page
- An action link on a card

![Action on Phones card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/launchguidedinteraction.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

The generated Omniscript is a Lightning Web Component. Based on the business logic, some users modify the generated Omniscript.