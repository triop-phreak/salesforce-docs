---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: f8b14785b354c8b62ddf236826f9fea5b535aca971852cf48f45aead85232e3e
title: How to Build Salesforce Diagrams
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/reference-diagrams/guides/introduction.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/introduction.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 489eac4a4c252e43a27352facfdf047312ac527f3d38fdef55815a1f523d3bfb
products:
  - Reference Diagrams
  - Architect Site Content Repo
updated_at: 2024-09-01T00:00:00Z
---
## Introduction

Diagrams are an essential tool and a key part of architectural work. They enable us to communicate many different ideas to many different kinds of stakeholders.

Diagrams help delivery teams stay aligned, by serving as a single source of truth about the realities of implementations and products. Diagrams are also a critical way to empower business stakeholders to make the right purchasing and technology decisions.

### Why We Diagram

A modern Salesforce solution is rarely a single product. It spans multiple clouds, platform services, and often systems from other vendors, each with its own vocabulary, owners, and constraints. Describing all of that in prose forces readers to assemble the picture in their heads, and each reader assembles a slightly different one. A diagram puts one picture on the table so that people can point at it, question it, and correct it.

That shared picture pays off in several ways:

- **Shared understanding:** Architects, developers, administrators, security reviewers, and executives can discuss the same thing, rather than their own private interpretations of it.
- **Earlier discovery of problems:** Gaps, missing owners, risky dependencies, and hidden assumptions are far easier to spot on a page than in a requirements document or in working code. Finding them during design is much cheaper than finding them during delivery.
- **Better decisions:** Seeing which capabilities overlap, where systems meet, and what a change would touch makes tradeoffs concrete for the people who have to approve them.
- **Durable knowledge:** A good diagram outlasts the meeting where it was drawn. It helps new team members get oriented, supports handoffs, and records why the solution looks the way it does.

### Diagram for Your Audience

A diagram is a piece of communication, and communication only works when it fits the reader. The same solution can, and usually should, be drawn several different ways:

- An executive deciding on a purchase wants to know which capabilities they get and what business outcomes those capabilities support. Product names and a few clear groupings matter more than protocols.
- A delivery lead planning a project wants to see what is involved, who owns each piece, and what has to happen first.
- A developer or integration specialist wants to see systems, interfaces, authentication, data direction, and volumes.
- A security or compliance reviewer wants to see where data lives, where it crosses a boundary, and who or what can reach it.

No single diagram serves all of these readers. One that tries to will be too dense for the first reader and too vague for the last. Start by asking who will read the diagram, what they already know, and what you want them to understand or decide afterward. Then draw a diagram built for that audience, even if it means drawing several diagrams of the same solution. The [diagram types](#diagram-types) below exist to help you choose the right view for the right reader.

Purpose-built does not mean disconnected. Diagrams of the same solution should use the same names, the same grouping, and the same visual conventions, so a reader can move from the executive view to the technical view without having to relearn anything.

### Common Mistakes

Most unhelpful diagrams fail in the same few ways:

- **Drawing for everyone:** Trying to serve every audience at once produces a diagram that serves none of them well.
- **Including everything:** Showing every system, field, and edge case buries the message. If an element does not support the point, remove it. Put the detail in a second diagram instead.
- **Mixing levels of detail:** Placing a business capability next to an API endpoint, or a whole product next to a single object, leaves the reader unsure what kind of thing they are looking at. Keep each diagram at one level.
- **Using arrows by default:** Many diagrams put an arrowhead on every line because that is what diagrams look like. An arrowhead is a claim, and readers will believe it. Depending on the diagram, it can mean data flows this way, a request starts here, one system depends on another, or one step follows another. When the line only says two things are related, or when data moves in both directions, a one-way arrow says something untrue. Use arrowheads only when direction is part of your message, say what the direction means in the key, and use a plain line when it is not.
- **Relying on color or icons alone:** Meaning that depends on color or an unfamiliar icon is lost on printouts, on screens with poor contrast, and for readers who do not see color well. Pair visual cues with labels.
- **Skipping the context:** A diagram with no title, no stated purpose, and no scope leaves readers guessing what question it answers and whether it is current.
- **Letting it go stale:** A diagram that no longer matches reality is worse than none, because people trust it. Retire or update diagrams when the solution changes.

### Diagram Guidelines

**Diagrams should:**

- Read left to right and top to bottom, as closely as possible
- Convey a message concisely, with an appropriate scope of information for readability
- Utilize [Salesforce Diagrams Standard Components](https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/kit-of-parts), including Cards and a Header with a clear description describing the content, scope and purpose of the diagram

## Diagram Scope

The scope of a diagram should be limited to only the critical information to convey for a specific topic. Anything that is not required to capture the message you intend to communicate should be excluded. Multiple diagrams can (and should) be created to capture varying concepts, in order to more clearly communicate and narrow the focus of diagram content.

- Define the critical information/message you need to convey to your audience
- Classify logical scope(s) in order to focus the information to capture the message
- Identify the most appropriate diagram type(s) to use as templates

## Diagram Types

Salesforce Diagrams has defined our most useful/popular types of diagrams in order to help you easily utilize templates and understand diagramming conventions. Our current resources are classified as:

### Capability Maps

- Capture the property mix and relevant, key capabilities included in a solution
- Focus on functionality, business drivers and values

✨ Find Capability Maps in the [Reference Architecture Gallery](https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/section-capability-map)

### System Landscapes

- Capture the products and/or technical systems involved in a given implementation
- Focus on the properties, specific property aspects, and connections across properties

✨ Find System Landscape examples & templates in the [Reference Architecture Gallery](https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/section-system-landscape)

### Solution Architectures

- Include products or technologies with integration, behavior and/or functionality
- Focus on the detailed connections and/or communication aspects across properties

✨ Find Solution Architecture examples & templates in the [Reference Architecture Gallery](https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/section-solution-architecture)

### Roadmaps

- Help organizations plan and visualize the strategic implementation of capabilities, components, features, and systems over time
- Provide a clear view of implementation order, dependencies, and priorities

✨ Find Roadmap examples & templates in the [Reference Architecture Gallery](https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/section-roadmap)

### Interaction / Process / Flows

- Capture time-based steps, data flows, or interactions required to support a process
- Focus on and clarify (with sequenced numbering) the order of aspects/properties

✨ Find examples & templates of Interaction, Process, and Flow diagrams in the [Reference Architecture Gallery](https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/section-interaction-process-flow)

### Data Models / ERDs

- Capture entities (objects), relationships and concepts for metadata implementations

✨ Find Data Model examples & templates in the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html)

See examples of the Diagram Types in the [Reference Architecture Gallery](https://staging.architect.salesforce.com/diagrams) or our dedicated [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html). Utilize a template to quickly/easily create a diagram for your use case.

## Steps to create a diagram:

- Define the **scope** of the message you need to convey:

  - _Think about your audience, what properties/aspects you need to depict, what information is necessary to capture the message, and what can be excluded_

- Ensure there is a **Header** with a clear **Title** and a concise, thoughtfully-worded **Description** that captures the purpose, scope and message of your diagram

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-header.png" alt="Ensure there is a Header with a clear Title and a concise, thoughtfully-worded Description that captures the purpose, scope and message of your diagram"></img>

- Utilize **Cards** to capture the properties (systems, concepts, entities, etc.)

- Capture property details or key aspects / capabilities as needed in **Card Attributes**

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cards.png" alt="Card Attributes"></img>

- Depict relationships as needed with **Connectors** between your card properties

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-connectors.png" alt="Connectors"></img>

- Incorporate **Card Icons** where useful, available and/or appropriate

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cardicons.png" alt="Card Icons"></img>

- Use **Footers** and **Footer icons** to capture any other key property aspects

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-footerfootericons.png" alt="Footer Icons"></img>

**Warning:** due to a current limitation with Lucidchart, the footer icons in diagrams that are created from a template become undocked from the card. You will need to re-dock the icons by dragging them into the center of the footer.

See the [Standard Components page](https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/kit-of-parts) for more details and best practices.

**Have Salesforce Diagrams input or questions?** Please let us know your thoughts [here](https://docs.google.com/forms/d/e/1FAIpQLSe5RmVA2ZtpfGlR2u436FA4QN6QmJGdAWxtZ_AcRLMAH_US9Q/viewform?usp=sf_link).
