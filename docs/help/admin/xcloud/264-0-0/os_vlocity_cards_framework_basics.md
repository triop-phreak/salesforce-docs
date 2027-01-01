---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abde228214e83c31d2a7f3922902cf5f03fae916e3095c9dafd2a342cf662898
title: Vlocity Cards Framework Basics (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_vlocity_cards_framework_basics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_cards_framework_basics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19cfdede1204a57c269de7587e55a4df192281d3121305c572588f4b2cd85a6e
description: For the managed package runtime, the Vlocity Cards Framework provides tools for building customer-centric, industry-specific UI components and applications on the Salesforce platform. Cards are rich in information and actions relevant to the customer's context. Create your cards in a declarative design tool and add them to your Lightning or Community pages.
products:
  - Omnistudio
release: "264"
---
# Vlocity Cards Framework Basics (Managed Package)

For the managed package runtime, the Vlocity Cards Framework provides tools for building customer-centric, industry-specific UI components and applications on the Salesforce platform. Cards are rich in information and actions relevant to the customer's context. Create your cards in a declarative design tool and add them to your Lightning or Community pages.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Customer Context

Each customer is linked to multiple aspects of your company's products and services. Customers have accounts, preferred methods to receive bills, preferred means of contact, and a history of the products they have purchased as well as their interactions with the company. When agents must use different systems to gather contextual information about the customer, it affects customer service. Use the Vlocity Cards Framework to streamline customer engagement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Beginning with Vlocity Health and Insurance Summer '19, Vlocity supports Salesforce's Lightning Web Components programming model with Vlocity Lightning Web Components. Vlocity Lightning Web Components include components, functionalities, and templates exclusive to LWC Cards. LWC Cards enables you to use standard JavaScript and HTML to modify and extend Vlocity products.

## Designer

The framework features a card designer, a declarative tool to create UI components.

With the Classic Card Designer, build Angular cards and LWC enabled cards with templates and cards embedded in card layouts, with minimal code.

Build dynamic customer-centric UIs without code from a drag interface with [WYSIWYG](https://en.wikipedia.org/wiki/WYSIWYG) editing.

## Cards

A card is a block that contains a combination of pertinent information and links to processes within a specific context. For example, an account card can include unique account information, such as:

- Status
- Priority or service level agreement
- Creation date

![Vlocity Cards Context](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/cardscontext.png)

Actions on an account card might include:

- Closing a case
- Opening a new case
- Creating a new task

Each action in the Classic Card Designer can launch an Omniscript to begin a guided process, or perform other actions such as opening an external link.

In the Flexcard Designer, you can create an action that launches or updates an Omniscript, navigates to a web page or application, displays a flyout, fires an event, update field values, and more.

## Design and Layout

In the Classic Card Designer, each card and card layout is associated with a template to which you can modify or add HTML, CSS/SCSS, and JavaScript. Templates control the style and appearance of the card and the card layout, and they can be changed using the Template Designer.

![Vlocity Cards JavaScript Templates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/javascripttemplates.png)

Style individual elements or add custom CSS directly on an element within the Flexcard Designer. You can also make elements responsive.

## Data Sources

Select from multiple data source options to retrieve data to display on your cards.