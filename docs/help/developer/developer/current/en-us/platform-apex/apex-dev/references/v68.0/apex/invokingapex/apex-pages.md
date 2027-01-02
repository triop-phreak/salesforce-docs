---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3961ca6861bac336ad178fecef0042b2b737040a70d59309dea60a338791e572
title: Visualforce Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/invokingapex/apex-pages.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-pages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 052f26db680a5a20ff0a1210a7c70db9ad652a01abec8fb6c7277c5ae2ebd528
products:
  - Salesforce Platform
---

# Visualforce Classes

In addition to giving developers the ability to add business logic to Salesforce system events such as button clicks and related record updates, Apex can also be used to provide custom logic for Visualforce pages through custom Visualforce controllers and controller extensions.

- A custom controller is a class written in Apex that implements all of a page's logic, without leveraging a standard controller. If you use a custom controller, you can define new navigation elements or behaviors, but you must also reimplement any functionality that was already provided in a standard controller.

  Like other Apex classes, both standard and custom controllers execute entirely in user mode, in which the object and field-level permissions of the current user are enforced.

- A controller extension is a class written in Apex that adds to or overrides behavior in a standard or custom controller. Extensions allow you to leverage the functionality of another controller while adding your own custom logic.

You can use these system-supplied Apex classes when building custom Visualforce controllers and controller extensions.

- Action
- Dynamic Component
- IdeaStandardController
- IdeaStandardSetController
- KnowledgeArticleVersionStandardController
- Message
- PageReference
- SelectOption
- StandardController
- StandardSetController

In addition to these classes, the `transient` keyword can be used when declaring methods in controllers and controller extensions. For more information, see [Using the `transient` Keyword](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-keywords-transient.md).

For more information on Visualforce, see the _[Visualforce Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/)_.
