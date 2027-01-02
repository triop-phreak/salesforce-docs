---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1f9e8d36a2f6fe1fc9a0af7f2ded1cad7527e1a082e203ba2889153624b328c
title: Salesforce Accessibility Engineering Standards
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/overview.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bdd0474c191297588022f851a8cbfea462f6edc535ee415226f5ec6a1ce8adb
---
# Salesforce Accessibility Engineering Standards

The Product Accessibility team at Salesforce has documented standards to follow when designing, building, and testing digital products so they're accessible to the widest audience possible. We analyze each Web Content Accessibility Guidelines (WCAG) success criterion (SC) and create guidance specific to the Salesforce product ecosystem.

These standards are for accessibility professionals, engineers, designers, and QA testing Salesforce products for accessibility.

These documents were developed by an international team of accessibility specialists, including team members with visual, motor, and neurological disabilities, and contributors from diverse cultural backgrounds.

**note:** All requirements are for desktop environments only.

## What's in a standard

Each Accessibility Engineering Standard contains several sections:

- The Benefits section describes what populations are helped by the requirements.
- Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.
- Best practices are strongly recommended for new designs, features, or user stories, but bugs aren't filed against them.
- Testing protocols include standardized steps for testing each SC.
- Example bugs are common bug patterns found in Salesforce products and elsewhere.
- The Not a bug section describes common examples of UI behavior that work fine but are commonly misunderstood as bugs.
- Techniques and bug fix recommendations offer guidance for designing and fixing some of the most common patterns and bugs.
- Bug priority and impact levels include the appropriate priorities and impact levels for common bugs found under each SC.
  - P0: Bugs that cause direct harm to the user (flashing that may trigger seizures)
  - P1 (Task Blocking): Task blocking issues
  - P2 (Difficult to Use): Things that make it difficult to finish a task, but not impossible
  - P3 (Limited Impact): Things with limited user impact that are a technical failure under WCAG
- The Resources section includes links to other resources to better understand each SC.

## Standards documentation

We have standards for every WCAG 2.2 A and AA SC:

- [1.1.1 Non-text Content (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/111-non-text-content.md)
- [1.2.1 Audio-only and Video-only (Prerecorded) (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/121-audio-only-and-video-only-prerecorded.md)
- [1.2.2 Captions (Prerecorded) (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/122-captions-prerecorded.md)
- [1.2.3 Audio Description or Media Alternative (Prerecorded) (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/123-audio-description-or-media-alternative-prerecorded.md)
- [1.2.4 Captions (Live) (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/124-captions-live.md)
- [1.2.5 Audio Description (Prerecorded) (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/125-audio-description-prerecorded.md)
- [1.3.1 Info & Relationships (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/131-info-relationships.md)
- [1.3.2 Meaningful Sequence (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/132-meaningful-sequence.md)
- [1.3.3 Sensory Characteristics (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/133-sensory-characteristics.md)
- [1.3.4 Orientation (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/134-orientation.md)
- [1.3.5 Identify Input Purpose (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/135-identify-input-purpose.md)
- [1.4.1 Use of Color (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/141-use-of-color.md)
- [1.4.2 Audio Control (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/142-audio-control.md)
- [1.4.3 Contrast (Minimum) (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/143-contrast-minimum.md)
- [1.4.4 Resize Text (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/144-resize-text.md)
- [1.4.5 Images of Text (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/145-images-of-text.md)
- [1.4.10 Reflow (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/1410-reflow.md)
- [1.4.11 Non-text Contrast (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/1411-non-text-contrast.md)
- [1.4.12 Text Spacing (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/1412-text-spacing.md)
- [1.4.13 Content on Hover or Focus (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/1413-content-on-hover-or-focus.md)
- [2.1.1 Keyboard (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/211-keyboard.md)
- [2.1.2 No Keyboard Trap (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/212-no-keyboard-trap.md)
- [2.1.4 Character Key Shortcuts (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/214-character-key-shortcuts.md)
- [2.2.1 Timing Adjustable (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/221-timing-adjustable.md)
- [2.2.2 Pause, Stop, Hide (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/222-pause-stop-hide.md)
- [2.3.1 Three Flashes or Below Threshold (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/231-three-flashes-or-below-threshold.md)
- [2.4.1 Bypass Blocks (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/241-bypass-blocks.md)
- [2.4.2 Page Titled (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/242-page-titled.md)
- [2.4.3 Focus Order (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/243-focus-order.md)
- [2.4.4 Link Purpose (In Context) (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/244-link-purpose-in-context.md)
- [2.4.5 Multiple Ways (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/245-multiple-ways.md)
- [2.4.6 Headings and Labels (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/246-headings-and-labels.md)
- [2.4.7 Focus Visible (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/247-focus-visible.md)
- [2.4.11 Focus Not Obscured (Minimum) (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/2411-focus-not-obscured-minimum.md)
- [2.5.1 Pointer Gestures (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/251-pointer-gestures.md)
- [2.5.2 Pointer Cancellation (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/252-pointer-cancellation.md)
- [2.5.3 Label in Name (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/253-label-in-name.md)
- [2.5.4 Motion Actuation (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/254-motion-actuation.md)
- [2.5.7 Dragging Movements (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/257-dragging-movements.md)
- [2.5.8 Target Size (Minimum) (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/258-target-size-minimum.md)
- [3.1.1 Language of Page (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/311-language-of-page.md)
- [3.1.2 Language of Parts (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/312-language-of-parts.md)
- [3.2.1 On Focus (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/321-on-focus.md)
- [3.2.2 On Input (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/322-on-input.md)
- [3.2.3 Consistent Navigation (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/323-consistent-navigation.md)
- [3.2.4 Consistent Identification (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/324-consistent-identification.md)
- [3.2.6 Consistent Help (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/326-consistent-help.md)
- [3.3.1 Error Identification (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/331-error-identification.md)
- [3.3.2 Labels or Instructions (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/332-labels-or-instructions.md)
- [3.3.3 Error Suggestion (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/333-error-suggestion.md)
- [3.3.4 Error Prevention (Legal, Financial, Data) (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/334-error-prevention-legal-financial-data.md)
- [3.3.7 Redundant Entry (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/337-redundant-entry.md)
- [3.3.8 Accessible Authentication (Minimum) (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/338-accessible-authentication-minimum.md)
- [4.1.2 Name, Role, Value (A)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/412-name-role-value.md)
- [4.1.3 Status Messages (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/413-status-messages.md)
