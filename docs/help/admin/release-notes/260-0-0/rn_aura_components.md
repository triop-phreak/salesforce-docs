---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91cb40b8c4e38201a336ffc656ea42faf768a6cae0d5aef76ce1cce8a9bee621
title: Changed Aura Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_aura_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aura_components.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0923b0c7000602eab55464e21e7a1344849a35c9974361d65bf4e24c0a7d8b2
description: These components have changes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Changed Aura Components

These components have changes.

lightning:combobox

This component now correctly participates in validation and form submissions, so the browser can set focus on the component when it contains an invalid value and the form is validated on submission.

lightning:datatable

When the status bar appears during inline editing, the height of the table container has been reduced by 3rem when there's more content than can fit the horizontal viewport. Reducing the height of the container makes the horizontal scroller visible above the status bar in the table footer.

These accessibility behaviors are new.

- When you specify `displayReadOnlyIcon: true` and `editable:false`, the lock icon now displays inside a `<span>` element that contains `aria-label="Locked Column Name"` and `role="image"`, where `Column Name` refers to the label that you define for the column.
- The `<span>` element that contains assistive text for the lock icon has been removed.

lightning:input

The calendar on the input fields of type `date` and `datetime` have these accessibility changes.

- The `<select>` element for month and year selections now specify the `aria-describedby` attribute. The `<div>` element that specifies `role="status"` contains an empty `<div>` element. When a field-level error occurs, the element renders assistive text for screen readers.
- The `tabindex` attribute has been moved from the `<td>` elements on the calendar to the day buttons, which are inner `<span>` elements that specify `role="button"`.
- The `aria-selected`, `aria-current`, and `aria-disabled` attributes have been moved to the inner `<span>` element that specifies `role="button"`.
- The `aria-label` attribute has been added to the `<span>` element that specifies `role="button"`, which indicates `day month year, button`. For example: `8 October 2025, button`, depending on the screen reader.

lightning:inputAddress

If the Geolocation API times out after 10 seconds, the address lookup field defaults to San Francisco, CA with a latitude of 37.790091 and longitude of -122.396848 instead of your current position. A timeout can occur due to factors such as browser security settings, network conditions, and device capabilities.

lightning:inputField

The calendar on the input field of type `date` and `datetime` has the same accessibility changes as those for `lightning:input`.

lightning:navigation

Use the new `standard__flow` `PageReference` type. See [Navigate to Flows in Lightning Experience from Custom Lightning Components](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_extend_standard_flow_pageReference_type.htm&release=260&type=5 "You can now navigate to a screen flow or autolaunched flow in Lightning Experience from a custom Aura or Lightning web component. Your Lightning component developer uses the Aura lightning:navigation component or the lightning/navigation Lightning web component to navigate to the new Standard Flow PageReference type or generate a URL from the PageReference type.") .

lightning:radioGroup

A `<div>` element that specifies `role="status"` has been added to contain an empty `<div>` element on load. When a field-level error occurs, the element renders a `<span>` element with the field label as assistive text for screen readers.

lightning:tree

The chevron icon next to the tree item now uses the bare variant and displays in blue.

lightning:treeGrid

After you press the Right Arrow key on a row to expand the row, the subsequent Right Arrow key press now focuses on the checkbox column, if the column isn't hidden.

#### See Also

- [Lightning Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference/)
- [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/platform/lwc/guide/)
- [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_framework.htm)