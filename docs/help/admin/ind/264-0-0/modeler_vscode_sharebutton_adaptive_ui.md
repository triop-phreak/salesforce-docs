---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5444f036c3b080be288ba84244a0b38056b22bb8fed463cce0ce7364a433a42b
title: ShareButton Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_sharebutton_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sharebutton_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bbf5c1a0727bd33b2f1f1359991bc904b856400329e30db4688ee35448c794a
description: The ShareButton is a header action control designed to trigger native mobile operating system sharing directly from attachment viewers and detail headers (for example, Picture Taking Tags, Image or Video Navigation Viewer).
products:
  - Consumer Goods
release: "264"
---
# ShareButton Control

The ShareButton is a header action control designed to trigger native mobile operating system sharing directly from attachment viewers and detail headers (for example, Picture Taking Tags, Image or Video Navigation Viewer).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

It operates alongside the programmatic ShareManager.shareAttachmentAsync (meta) Business Logic API, sharing one attachment at a time without requiring custom native mobile device code.

## ShareButton Attributes

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Unique identifier of the control within the UI contract. | string | Yes | Uniqueness (contract). |
| showPortraitLabel | Determines whether the button label displays alongside the icon in portrait orientation. | boolean (true | false) | No | Default: false. |

## Supported Bindings and Resources

The <Bindings> container defines the localized text, iconography, and target attachment to share.

     
| Target | Description | Element Type | Data Type | Required? | Validation / Best Practice |
| --- | --- | --- | --- | --- | --- |
| Text | Localized label for accessibility and display. | <Resource> | Label | Yes | Localized UI label. |
| Image | Icon resource displayed on the button. | <Resource> | Image | Yes | Standard Adaptive UI icon token (for example, ShareLumina). |
| MediaPath | Logical path of the attachment to share. | <Binding> | Text | Yes | Accepts path string or MediaPath/DomBlob-backed object. Always bind a non-empty target; missing paths fail silently at runtime. |
| Type | MIME type or file extension used during local file resolution. | <Binding> | Text | Recommended | E.g., image/jpeg, png, mp4. Ensures reliable resolution for cloud-backed URLs (e.g., Salesforce ContentVersion VersionData paths). |

## Behavior and Functional Characteristics

- UI-Owned Execution: Resolves the logical attachment path directly within the UI layer and invokes the native OS share sheet. It does not call ShareManager.
- Anchor Positioning: Uses the tapped DOM bounding rectangle to position the native share popover (essential for iPad popover alignment).
- No Process Events: Does not dispatch a modeled ButtonPressedEvent. Do not add an <Events> element expecting process callbacks.
- Debounced Taps: Repeated taps while a share request is already resolving are automatically ignored.
- Failures Fail Silently: If MediaPath is invalid or cannot be resolved locally, the action terminates silently with no user-facing error message or disabled state.
- Single Item Sharing: Shares exactly one attachment per invocation.
- Unsupported Features: Role-based visibility and editability (VisibilityRoles, EditabilityRoles, roleBasedEAR), and explicit disabled attributes are ignored.

Sample XML Code

Attachment Viewer HeaderLine with ShareButton

```
<UIDescription name="Call::PictureTakingTagsLuminaUI" schemaVersion="2.0">
  <Page pagePattern="MasterDetailSectionPage">
    <HeaderLine>
      <Bindings>
        <Resource target="Text" type="Label" id="ImageHeaderId" defaultLabel="Image" />
      </Bindings>

      <!-- Native Share Button Integration -->
      <ShareButton name="ShareItem" showPortraitLabel="true">
        <Bindings>
          <Resource target="Text" type="Label" id="Share" defaultLabel="Share" />
          <Resource target="Image" type="Image" id="ShareLumina" />
          <Binding target="MediaPath"
                   type="Text"
                   binding="ProcessContext::SelectedAttachment.attachmentBlob"
                   bindingMode="ONE_WAY" />
          <Binding target="Type"
                   type="Text"
                   binding="ProcessContext::SelectedAttachment.fileType"
                   bindingMode="ONE_WAY" />
        </Bindings>
      </ShareButton>
    </HeaderLine>
  </Page>
</UIDescription>
```