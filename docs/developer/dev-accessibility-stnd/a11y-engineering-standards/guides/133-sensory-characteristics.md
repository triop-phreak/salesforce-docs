---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ed9b43c2a89dfa124290efcda05ce8945d4071ddeb3a2a0cf9500c6a3ce6d28
title: 1.3.3 Sensory Characteristics (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/133-sensory-characteristics.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/133-sensory-characteristics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8988f92b4e20086a01c99c640e087cb8d643a0edbdaa840db50874882031c6a
---
# 1.3.3 Sensory Characteristics (A)

Success Criterion (SC) 1.3.3 Sensory Characteristics requires that on-screen instructions don't rely only on characteristics that depend on a particular sense, such as shape, color, size, visual location, orientation, or sound. This page describes the benefits, requirements, testing steps, example bugs, and fix recommendations.

## Benefits

SC 1.3.3 Sensory Characteristics deals with on-screen instructions. It benefits users who can't perceive shape, size, visual placement, sound, or other characteristics that rely on a particular sense. For example, a blind or colorblind user can't rely on color vision to locate a button if the only instruction given is "select the red button."

## Requirements

**note:** Although WCAG guidelines apply to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

Any instructions provided for understanding and operating content don't rely only on sensory characteristics of components. Examples of sensory characteristics include:

- Shape
- Color
- Size
- Visual location
- Orientation
- Sound

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Testing protocol

1. Identify any instructions related to understanding or operating content on the page.
2. Determine whether any of those instructions reference only visual characteristics, such as shape, color, size, visual location, or orientation, or audio characteristics, such as the pitch of a sound. If an instruction uses only sensory characteristics, it's a bug.

## Example bugs

- Instructions on a page refer only to visual characteristics, for example, "Look next to the gear icon for the button."
- (Rare in Salesforce) Instructions on a page refer only to sound characteristics, for example, "Click through the pages until you hear the high pitched sound."

## Not a bug

- For content in English, screen reader users generally understand that "above" means content earlier in the DOM and "below" means content later in the DOM. If the visual order matches the programmatic reading order, the words "above" and "below" are acceptable for the purpose of this SC.

## Techniques and bug fix recommendations

For any instructions that reference sensory characteristics, make sure that they also reference another non-sensory characteristic, such as the accessible name of the element. Examples:

- **Weak:** "Select the red button to stop this process."
- **Accessible:** "Select the red Stop button to stop this process."
- **Weak:** "See the checkboxes to the left."
- **Accessible:** "See the checkboxes to the left under the 'Select a location' heading."

## Bug priority and impact levels

| **Impact level** | **Priority** | **Description** |
| ---------------- | ------------ | --------------- |
| Accessibility: Difficult to Finish | P2 | Information and instructions rely only on the ability to see, for example, they reference visual characteristics such as shape, color, size, visual location, or orientation. |

## Resources

- Success Criterion: [1.3.3 Sensory Characteristics](https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 1.3.3 Sensory Characteristics](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/1.3.3/)
