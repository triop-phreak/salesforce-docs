---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: ef6b00f50e13865467c0cb38a82d7005b7dd0512aa6f84ab9e01f18c8e6c2adc
title: Standard Components
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/reference-diagrams/guides/kit-of-parts.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/kit-of-parts.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: a56676f692b35a1bbbc2c96c81f21d0221c863ad99c1a39a03143b9889a1e1d5
products:
  - Reference Diagrams
  - Architect Site Content Repo
updated_at: 2024-09-01T00:00:00Z
---
## Standard Components

Standard Components make it easy for you to build, customize, and reuse high-quality, consistent diagrams.
Salesforce recommends Lucid for architecture diagrams.
Professional styling is utilized by all the Salesforce diagram shapes and templates.

<a class="template-button" href="https://www.lucidchart.com/blog/salesforce-shape-library" target="new">
    <img src="https://a.sfdcstatic.com/developer-website/prod/images/architect/logos/lucidchart.png" alt="Salesforce Shape Library and Templates in Lucidchart"></img>
    Salesforce Shape Library and Templates in Lucidchart
</a>
<br/>

Find examples of how to use components in the [Reference Architecture Gallery](https://architect.salesforce.com/diagrams#reference-architecture-gallery)

## Best Practices

The following sections capture detailed best practices for the [Header](#header), [Cards](#cards), [Icons](#icons) and [Connectors](#connectors) included in the Standard Components.

## Header

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-header.png" alt="Diagram Header"></img>

The Header should be present on all diagrams and include:

- A title that can be quickly understood by your audience
- A clear description of what the diagram covers, it’s purpose and intent
- (optional) your logo or company name to convey the author
- (optional) a Key to clarify icons, designs or symbols used as classifications

The size should take up at least 10% of the diagram height and 100% of the width.

The font size of the description should be at least half the size of the title.

A Key should be included when Icons, connectors, colors, etc. are used that are not specified with titles on the diagram itself. The key should be grouped into even rows when possible.

## Cards

All properties of your diagram should be represented with a card. Cards can be resized and they can have either transparent or colored fills. There are multiple sections of the card providing variations that you can use to represent different concepts in your diagram.

### **Card Anatomy**

An example card is below, with the different sections described. The only required Card content is the Title. The other sections are available to utilize as needed for specific use cases.

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/standardcomponents-cardanatomy.png" alt="Card Anatomy"></img>

**Card Icon**  
Card icons are visual assets representing the card property

**Card Title**  
The card title is a name for card that can be quickly understood, capturing what property, area or concept the card represents

**Card Attributes**  
Card attributes are text-based details about the property, represented as a list and used when you need to capture and convey multiple points of data

**Card Footer**  
The card footer provides additional characteristics of the property. Examples include: Package/ Object/ API names, Ownership, Capabilities, etc.

**Card Footer Icons**  
The footer icons section is for visual assets to display additional information about the property. Examples include: channels, shared services, capabilities, etc. Footer icons should be included / explained in your diagram key.

Warning: due to a current limitation with Lucidchart, the footer icons in diagrams that are created from a template become undocked from the card. You will need to re-dock the icons by dragging them into the center of the footer.


### **Card Variations**

Utilizing different sections provides different card variations for different uses. You can mix and match card anatomy as needed to create these variations in your diagrams. See examples below:

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/standardcomponents-cardvariations1.png" alt="Collapsed Card"></img>

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/standardcomponents-cardvariations2.png" alt="Detailed Card"></img>

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/standardcomponents-cardvariations3.png" alt="Detailed Card with Footer"></img>

Refer to the [Reference Architecture Gallery](https://architect.salesforce.com/diagrams#reference-architecture-gallery) for ideas on how to use these variations.

Make use of the ability to adjust your cards’ size and color as needed to distinguish types and create clear, understandable diagrams.

## **Containers**

Cards can also act as containers i.e. groupings for multiple properties. You can nest cards inside of another card to represent hierarchical relationships or classify related properties as needed.

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/standardcomponents-containers.png" alt="Containers"></img>

## **Icons**

Salesforce Diagrams provide a basic set of Salesforce Product Logos as well as additional icons to represent properties and other areas in your diagram.

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/standardcomponents-icons.png" alt="Icons"></img>

You can find examples of how to use Icons in the [Reference Architecture Gallery](https://architect.salesforce.com/diagrams#reference-architecture-gallery)

_For additional icons, refer to the [Lightning Design System icons.](https://www.lightningdesignsystem.com/icons/)_

## Connectors

Connectors should always utilize elbow connection lines, and be straight whenever possible for greater readability.

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-connectors.png" alt="Connectors and Pills"></img>

**Connectors** represent a relationship, integration, or process step between two cards. Line styles indicate a different type of connection and should be represented in your diagram key. Endpoints indicate direction of an integration or process connector. Endpoints also indicate cardinality and ordinality on a relationship connector.

**Pills** are utilized to provide details about the connections. Refer to [Solution Architecture](https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/section-solution-architecture) and [Interaction Process Flow](https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/section-interaction-process-flow) diagrams for example uses of pills.

## Accessibility

Around the world, approximately [1.3 billion](https://www.salesforce.com/company/legal/508_accessibility/#:~:text=Product%20Accessibility%20Status&text=Around%20the%20world%2C%20approximately%201.3,global%20economy%20that%20includes%20everyone.) people live with some form of disability, accounting for 15% of the world’s population. Accessibility is about making your diagram understandable for all your viewers. There are two particular focus areas that can help your diagrams be more accessible: optimizing for screen readers and using color contrast appropriately.

You can find more resources on designing for accessibility on the [Salesforce Design blog](https://medium.com/salesforce-ux/tagged/accessibility).

**Screen Readers**  
A screen reader is a software application that reads aloud the words in a file, app, or website. A screen reader can read diagrams to individuals who are unable to see it clearly. The best format for screen reader compatibility is PDF (Portable Document Format). Unlike images and non-accessible applications, PDFs can be accessed by screen readers for reading words, shapes, and colors. Exporting your diagrams to PDF format when sharing with others can boost accessibility.

**Color Contrast**  
Increasing the color contrast is another way to help your diagram be more accessible.
People will be better able to recognize and read your diagrams when they meet the [Web Content Accessibility Guidelines (WCAG) minimum color contrast](https://www.w3.org/TR/UNDERSTANDING-WCAG20/visual-audio-contrast-contrast.html) of having a 4.5:1 ratio between the background color behind the text and the color of the text itself.

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/standardcomponents-accessibility.png" alt="Color palette sample to show suggested contrast"></img>

Each color in the [Salesforce color system](https://medium.com/salesforce-ux/the-salesforce-color-system-c7c6b5b9c577) has a number, between 0 and 100, associated with it. When choosing colors for your diagrams, make sure the background color behind the text is at least 50 points greater than or less than the color of the text. For example, if your background color is 80, then your text color should be no higher than 30\. Consider using the 50-point rule as needed for borders and outlines as well.

**Have Salesforce Diagrams input or questions?** Please let us know your thoughts [here](https://docs.google.com/forms/d/e/1FAIpQLSe5RmVA2ZtpfGlR2u436FA4QN6QmJGdAWxtZ_AcRLMAH_US9Q/viewform?usp=sf_link).
