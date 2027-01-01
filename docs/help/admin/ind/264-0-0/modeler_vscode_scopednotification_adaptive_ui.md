---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06b48c483577bd3b28a343dfc25a81d748049ec3a9d2aa2d851833007ecee524
title: ScopedNotification Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_scopednotification_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_scopednotification_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc4d6fbb05470b6fbca7fdac4dfc9fa06fbdbe6d502b805601bffc2973b2fc10
description: The ScopedNotification control is an inline, read-only notification banner for Adaptive UI. It presents a single message accompanied by a semantic icon across five distinct variants, rendering either above a card header inside a CardContainer or above the body content in a SingleSectionDialogPage.
products:
  - Consumer Goods
release: "264"
---
# ScopedNotification Control

The ScopedNotification control is an inline, read-only notification banner for Adaptive UI. It presents a single message accompanied by a semantic icon across five distinct variants, rendering either above a card header inside a CardContainer or above the body content in a SingleSectionDialogPage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The table lists the ScopedNotification attributes.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| variant | Visual styling, semantic color palette, and accessibility behavior. | success | error | info | warning | default | No | Defaults to warning at runtime. Schema validates against allowed enum values. |

## Variant Specifications

    
| Variant | Background Token | Text / Icon Color Token | Default Icon | Accessibility Role |
| --- | --- | --- | --- | --- |
| success | \--slds-g-color-success-container-1 | \--slds-g-color-on-success-1 | success.svg | status (polite) |
| error | \--slds-g-color-error-container-1 | \--slds-g-color-on-error-1 | error.svg | alert (assertive) |
| info | \--slds-g-color-info-container-1 | \--slds-g-color-on-info-1 | info.svg | status (polite) |
| warning (default) | \--slds-g-color-warning-container-1 | \--slds-g-color-on-warning-1 | warning.svg | alert (assertive) |
| default | \--slds-g-color-surface-container-3 | \--slds-g-color-on-surface-1 | fallback.svg | status (polite) |

## ScopedNotification Bindings

The <Bindings> element supports the following targets:

    
| Target | Description | Value or Pattern | Required? | Additional Details |
| --- | --- | --- | --- | --- |
| message | Text message displayed in the banner. | Label or fixed string | Yes | The control renders nothing if this target is empty or unprovided. |
| iconSrc | Resource path or identifier overriding the variant's default SVG icon. | Image or SVG path | No | Inherits variant theme color via a CSS mask. |

## Validations and Placement Rules

- Requires a Lumina runtime context.
- When placed as a child of <CardContainer>, it renders directly above the card header and requires schemaVersion="2.0" or higher (Error 3114619).
- Valid at <Page> level strictly within SingleSectionDialogPage layouts, rendering above the page body. (Runtime skips rendering on standard multi-section page branches).

Sample XML Code

```
<CardContainer name="CancelVisitCard">
  <ScopedNotification variant="error">
    <Bindings>
      <Binding target="message" binding="[message binding path]" bindingMode="ONE_TIME" />
      <Binding target="iconSrc" binding="[optional custom icon path]" bindingMode="ONE_TIME" />
    </Bindings>
  </ScopedNotification>
</CardContainer>
```