---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d5d6ab92f35a1133223c87519295b6fd93f6df5497621d537fa031d5e415f00
title: Change the Form Display Density
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-display-density.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-display-density.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c79a68dbda21f0d35a5f5d8e04ee957409b4e8e17589e72399d8e0fa37da888e
products:
  - Salesforce Platform
---
# Change the Form Display Density

In Lightning Experience, the display density setting determines how densely content is displayed and where field labels are located. Display density is controlled for the org in Setup, and users can also set display density to their liking from their profile menu.

An org’s comfy setting places the labels on the top of fields and adds more space between page elements. Contrastingly, compact is a denser view with labels on the same line as the fields and less space between lines. The cozy setting resembles compact, but with more space between lines.

You can design your form to respect the display density setting, or set the form density to override the display density setting. Overriding display density gives you more control over the label location, but doesn’t affect spacing. In addition, you can set individual fields in your form to use variants that change the label location for the field.

## Use the Org’s Default Display Density in a Form

`lightning-record-edit-form`, `lightning-record-view-form`, and `lightning-record-form` adapt to your org's display density by default or when you set `density="auto"`.

```xml
<lightning-card icon-name="standard:contact" title="record-edit-form">
    <div class="slds-p-horizontal_small">
        <!-- Replace the record-id with your own -->
        <lightning-record-edit-form record-id="003RM0000066Y82YAE"
                                  object-api-name="Contact"
                                  density="auto">
            <lightning-messages></lightning-messages>
            <lightning-input-field field-name="FirstName"></lightning-input-field>
            <lightning-input-field field-name="LastName"></lightning-input-field>
            <lightning-input-field field-name="Email"></lightning-input-field>
            <lightning-input-field field-name="Phone"></lightning-input-field>
        </lightning-record-edit-form>
    </div>
</lightning-card>
```

## Override the Org’s Display Density

To override the org's display density, specify `density="compact"` or `density="comfy"`. The `cozy` value isn’t supported on the `density` attribute. If an org's display density is set to cozy, labels and fields are on the same line by default.

The following table lists the org’s display density settings and how they relate to the form density on `lightning-record-edit-form`, `lightning-record-view-form`, and `lightning-record-form`.

| Org Display Density | Form Density                  | Field Label Alignment                  |
| ------------------- | ----------------------------- | -------------------------------------- |
| Comfy               | `auto` (default) or `comfy`   | Labels are above fields                |
|                     | `compact`                     | Labels and fields are on the same line |
| Cozy                | `auto` (default) or `compact` | Labels and fields are on the same line |
|                     | `comfy`                       | Labels are above fields                |
| Compact             | `auto` (default) or `compact` | Labels and fields are on the same line |
|                     | `comfy`                       | Labels are above fields                |

## Reduce Space Between the Label and Field

When the form density is `compact`, the labels and fields can appear too far apart for a single column form in a larger region. To reduce the space between the label and field when the form uses compact density, use the `slds-form-element_1-col` class on `lightning-input-field` or `lightning-output-field`.

```xml
<lightning-card icon-name="standard:contact" title="record-edit-form">
    <div class="slds-p-horizontal_small">
        <!-- Replace the record-id with your own -->
        <lightning-record-edit-form record-id="003RM0000066Y82YAE"
                                  object-api-name="Contact"
                                  density="compact">
            <lightning-messages></lightning-messages>
            <lightning-input-field field-name="FirstName" class="slds-form-element_1-col"></lightning-input-field>
            <lightning-input-field field-name="LastName" class="slds-form-element_1-col"></lightning-input-field>
            <lightning-input-field field-name="Email" class="slds-form-element_1-col"></lightning-input-field>
            <lightning-input-field field-name="Phone" class="slds-form-element_1-col"></lightning-input-field>

        </lightning-record-edit-form>
    </div>
</lightning-card>
```

## Set Label Variants on Form Fields

You can set a variant on `lightning-input-field` if you want specific fields to have a label and field alignment that’s different than that used by the form. A variant overrides the display density for that field.

`lightning-input-field` supports these variants: `standard` (default), `label-hidden`, `label-inline`, and `label-stacked`.

This example displays two input fields with inline labels, while the rest of the fields have labels displayed on top of fields due to the comfy form density.

```xml
<lightning-card icon-name="standard:contact" title="record-edit-form">
    <div class="slds-p-horizontal_small">
        <!-- Replace the recordId with your own -->
        <lightning-record-edit-form record-id="003RM0000066Y82YAE"
                                  object-api-name="Contact"
                                  density="comfy">
            <lightning-messages></lightning-messages>
            <lightning-input-field field-name="FirstName" variant="label-inline"></lightning-input-field>
            <lightning-input-field field-name="LastName" variant="label-inline"></lightning-input-field>
            <lightning-input-field field-name="Email"></lightning-input-field>
            <lightning-input-field field-name="Phone"></lightning-input-field>
        </lightning-record-edit-form>
    </div>
</lightning-card>
```

`lightning-output-field` supports these variants: `standard` (default) and `label-hidden`.

This example displays output field values without labels when the form density is `comfy`. Hidden labels are available to assistive technology.

```xml
<lightning-card icon-name="standard:contact" title="record-view-form">
    <div class="slds-p-horizontal_small">
        <!-- Replace the recordId with your own -->
        <lightning-record-view-form record-id="003RM0000066Y82YAE"
                                  object-api-name="Contact"
                                  density="comfy">
            <lightning-messages></lightning-messages>
            <lightning-output-field field-name="FirstName" variant="label-hidden"></lightning-output-field>
            <lightning-output-field field-name="LastName" variant="label-hidden"></lightning-output-field>
            <lightning-output-field field-name="Email" variant="label-hidden"></lightning-output-field>
            <lightning-output-field field-name="Phone" variant="label-hidden"></lightning-output-field>
        </lightning-record-view-form>
    </div>
</lightning-card>
```

Additionally, to reduce the space between the label and field when the label variant is `label-inline`, use the `slds-form-element_1-col` class on `lightning-input-field`.

## Usage Considerations

Admins can set the default display density for the org on the Density Settings setup page. Users can choose their own display density at any time. Admins can’t override a user’s display density setting. The org’s default display setting depends on the Salesforce edition. Density changes don’t apply to Salesforce Classic, Experience Cloud sites, or the Salesforce mobile app. For more information, see [Configure User Interface Settings](https://help.salesforce.com/articleView?id=customize_ui_settings.htm).

**See Also**

- [_Component Reference_: `lightning-record-edit-form`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form)
- [_Component Reference_: `lightning-record-view-form`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form)
