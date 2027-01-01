---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd597414db6fc2b913d918862c48f9d76f87ad6915904faa0bf7399197314d0f
title: Changed Aura Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_aura_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aura_components.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c1157739e09ad0c0c8aa7c4e5282d2b23eb946458e41d0da0bcaaa1957773c9
description: These components have changes.
products:
  - Cross Cloud
release: "262"
---
# Changed Aura Components

These components have changes.

lightning:carouselImage

For right-to-left languages, the currently selected carousel image is now visible.

lightning:clickToDial

For right-to-left languages, the phone icon now appears on the right of a telephone number.

lightning:combobox

The `variant` attribute supports a new value.

- `button`—A pill-shaped combobox with SLDS icon support. Specify the SLDS icon name on the optional `iconName` property on each option. When you select an option, the icon and option label are shown on the button.

lightning:dualListbox

These accessibility behaviors are new.

- The move buttons are disabled if no items on the left are selected.
- The reorder buttons are disabled if there are no items on the right.
- Required options can receive keyboard focus so screen readers can announce them.
- To accommodate high magnification when zoom is greater than 200%, the list boxes stack vertically, separated by up and down arrow icons instead of right and left arrow buttons.

lightning:datatable

These accessibility behaviors are new.

- In action mode, when you tab into an editable cell, the cell no longer displays an input field automatically. To activate the input field, tab again to focus on the edit (pencil) icon and press the Enter key.
- In navigation mode, when you tab into the header checkbox cell, press the Space key once to focus and toggle the checkbox, which selects or deselects all rows. Previously, you pressed the Space key to focus on the checkbox and pressed the Space key again to toggle the checkbox.

lightning:formattedLocation

For right-to-left languages, latitude and longitude values with a minus (-) sign now display the minus sign on the left side.

lightning:formattedNumber

Large numbers with more than approximately 15 or 16 total digits can now be formatted correctly.

lightning:input

The input field of type `checkbox` has a new attribute.

- `indeterminate`—If present, the checkbox shows an indeterminate state, presenting a dash indicator instead of a checkmark or empty box. This is commonly used for "select all" checkboxes, presenting the dash indicator when only some items in a group are selected. Clicking the checkbox clears the indeterminate state.

These input field types have changed.

`datetime`—When `read-only` is specified, the time field no longer displays with a border and the icon is grayed out.

`checkbox-button`—Right-to-left languages are now supported.

`color`—The range indicator on the color picker has been converted from an anchor link to a button.

`time`—When `read-only` is specified, the time field no longer displays with a border and the icon is grayed out.

lightning:inputField

The time field has changed.

- When `readonly` is specified, the time field no longer displays with a border and the icon is grayed out.

lightning:inputName

- When `readonly` is specified, the salutation field no longer displays with a border and the icon is grayed out.

lightning:outputField

To ensure that records are easy to view especially when many fields are present, read-only fields now render with a bottom border.

lightning:slider

When you specify a value for the `max` attribute, you can no longer slide past this value while interacting with the component.

lightning:textarea

When you specify both `disabled` and `readonly` attributes, the styling appears the same as when the component specifies `disabled` only.

lightning:treeGrid

For right-to-left languages, the chevron icon now points downwards as expected.

#### See Also

- [Component Library](https://developer.salesforce.com/docs/platform/lightning-component-reference/)
- [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/platform/lwc/guide/)
- [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_framework.htm)