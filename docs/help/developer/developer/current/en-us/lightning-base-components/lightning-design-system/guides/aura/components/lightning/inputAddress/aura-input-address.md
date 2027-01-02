---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aedb37d8b3e974e7155bfa38c8c50fea647ec303247be787ce6d362667944c56
title: Input Address
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/inputAddress/aura-input-address.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-input-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbcf55636e6584b118b446c7a9c0170ede6a8fdefe39126763b42bd480fdf572
products:
  - Salesforce Platform
---

# Input Address

**`lightning:inputAddress`**

Represents an address compound field. This component requires API version 42.0 and later.

For Aura components only. For LWC development, use [`lightning-input-address`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input-address.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:inputAddress` component creates a compound field that includes the following constituent fields.

- Street
- City
- Province
- Country
- Postal code

The street field is displayed as a multi-line text field. The other fields are displayed as a text input field by default. The country and province fields are displayed as dropdown menus if you specify `countryOptions` and `provinceOptions` to provide options for menu items.

This example creates an address compound field with attributes to specify values for the constituent fields. The initial values are set directly with the attributes.

```html
<aura:component>
  <div style="max-width: 400px;">
    <lightning:inputAddress
      aura:id="myaddress"
      addressLabel="Address"
      streetLabel="Street"
      cityLabel="City"
      countryLabel="Country"
      provinceLabel="State"
      postalCodeLabel="PostalCode"
      street="1 Market St."
      city="San Francisco"
      country="US"
      province="CA"
      postalCode="94105"
      required="true"
      fieldLevelHelp="Enter your billing address"
    />
  </div>
</aura:component>
```

## Creating Dropdown Menus for Country and Province

To create a dropdown menu for the country and province, pass in an array of label-value pairs to `countryOptions` and `provinceOptions`. Use the `country` and `province` attributes to specify the default values on the dropdown menus.

This example adds a custom attribute `previousCountry` that's used to check if the country is changed.

```html
<aura:component>
  <aura:attribute
    name="provinceOptions"
    type="List"
    default="[
        {'label': 'California', 'value': 'CA'},
        {'label': 'Texas', 'value': 'TX'},
        {'label': 'Washington', 'value': 'WA'},
    ]"
  />
  <aura:attribute
    name="countryOptions"
    type="List"
    default="[
        {'label': 'United States', 'value': 'US'},
        {'label': 'Japan', 'value': 'JP'},
        {'label': 'China', 'value': 'CN'},
    ]"
  />
  <aura:attribute name="previousCountry" type="String" />

  <div style="max-width: 400px;">
    <lightning:inputAddress
      aura:id="myaddress"
      addressLabel="Address"
      streetLabel="Street"
      cityLabel="City"
      countryLabel="Country"
      provinceLabel="Province/State"
      postalCodeLabel="PostalCode"
      street="1 Market St."
      city="San Francisco"
      country="US"
      countryOptions="{! v.countryOptions }"
      provinceOptions="{! v.provinceOptions }"
      postalCode="94105"
      onchange="{! c.updateProvinces }"
    />
  </div>
</aura:component>
```

The client-side controller and helper Javascript file initialize the picklist values. The `updateProvinces` function is called when you change any address field.

The province options update only when you select a different country. The custom attribute `previousCountry` value is compared to the value of `country` before updating `provinceOptions`. This improves performance. Without the comparison, the `provinceOptions` picklist is always updated when you change a field in the address, even if you don't change the country selection.

The client-side controller:

```javascript
({
  init: function (cmp, event, helper) {
    cmp.set("v.countryOptions", helper.getCountryOptions());
    cmp.set("v.provinceOptions", helper.getProvinceOptions(cmp.get("v.country")));
  },
  updateProvinces: function (cmp, event, helper) {
    if (cmp.get("v.previousCountry") !== cmp.get("v.country")) {
      cmp.set("v.provinceOptions", helper.getProvinceOptions(cmp.get("v.country")));
    }
    cmp.set("v.previousCountry", cmp.get("v.country"));
  },
});
```

The helper Javascript file:

```javascript
({
  countryProvinceMap: {
    US: [
      { label: "California", value: "CA" },
      { label: "Texas", value: "TX" },
      { label: "Washington", value: "WA" },
    ],
    CN: [
      { label: "GuangDong", value: "GD" },
      { label: "GuangXi", value: "GX" },
      { label: "Sichuan", value: "SC" },
    ],
    VA: [],
  },
  countryOptions: [
    { label: "United States", value: "US" },
    { label: "China", value: "CN" },
    { label: "Vatican", value: "VA" },
  ],
  getProvinceOptions: function (country) {
    return this.countryProvinceMap[country];
  },
  getCountryOptions: function () {
    return this.countryOptions;
  },
});
```

Alternatively, you can enable state and country picklists in your org, and access the values through an Apex controller. For more information, see [Let Users Select State and Country from Picklists](https://help.salesforce.com/articleView?id=admin_state_country_picklists_overview.htm) in Salesforce Help.

**note:** The country you select determines which constituent fields are required. When a country isn't selected, the component defaults to the user locale's country code.

## Using the Locale Information

In Lightning Experience, the `locale` value corresponds to the Locale field on the Language & Time Zone page in the [user's personal settings](https://help.salesforce.com/s/articleView?id=xcloud.usersetup_lang_time_zone.htm).

By default, your org's locale setting determines the order and layout of the address fields.

For example, if you select "French (France)" in the Locale field, `lightning:inputAddress` uses `fr-FR` as the locale.

To override the locale on your user's settings, provide your own `locale` value.

```html
<lightning:inputAddress
  addressLabel="Address"
  streetLabel="Street"
  cityLabel="City"
  countryLabel="Country"
  provinceLabel="Province"
  postalCodeLabel="Postal Code"
  locale="en-US"
>
</lightning:inputAddress>
```

In this example, the `{!$Locale.userLocaleLang}` global value provider returns `fr` and the `{!$Locale.userLocaleCountry}` global value provider returns `FR`. The `lightning:inputAddress` component uses the `en-US` locale.

For more information, see [ \$Locale ](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/expr_locale_value_provider.htm) in the Lightning Aura Components Developer Guide.

If you pass in an invalid locale, the component uses `en-US`. The locale supports both hyphens and underscores, for example, `en-US` or `en_US`.

## Hiding the Province Field

The province field is used with countries that include a province in their addresses. This field can also be used as a field for state information, such as in United States addresses.

To visually hide the province field from the component's fields layout for locales that don't require it, set the `hideProvince` attribute to `true`. For example, you can use `hideProvince` when the `locale` is `fr-FR` or `zh-CN`.

```html
<lightning:inputAddress
  addressLabel="Address"
  streetLabel="Street"
  cityLabel="City"
  countryLabel="Country"
  provinceLabel="Province"
  postalCodeLabel="Postal Code"
  locale="fr-FR"
  hideProvince="true"
>
</lightning:inputAddress>
```

If you don't provide a value for `provinceLabel`, the component renders with a province field without a label. Hide the field using `hideProvince="true"`.

## Using Lookup to Find and Autofill an Address

To enable autocompletion of the address fields using an address lookup field, include the `showAddressLookup` attribute. The address lookup field is placed above the address fields you provide.

```html
<lightning:inputAddress
  showAddressLookup="true"
  addressLabel="Address"
  streetLabel="Street"
  cityLabel="City"
  countryLabel="Country"
  provinceLabel="State"
  postalCodeLabel="Zip Code"
  street="1 Market St."
  city="San Francisco"
  country="US"
  province="CA"
  postalCode="94105"
/>
```

When you start typing an address in the lookup field, a dropdown appears with matching addresses returned by the Google Maps Places API. Select an address from the dropdown to populate the address fields.

When location services is enabled on your browser, the component uses the browser's Geolocation API to determine the initial location. A timeout can occur due to factors such as browser security settings, network conditions, and device capabilities. If the Geolocation API times out after 10 seconds, the address lookup field defaults to San Francisco, CA with a latitude of 37.790091 and longitude of -122.396848 instead of your current position. To enable location services on your browser, see [Autocomplete Addresses](https://help.salesforce.com/s/articleView?id=xcloud.customize_maps_autocomplete.htm) in _Salesforce Help_.

## Filter Address Lookup Based on Country Options

To filter address lookups by country, pass in an array of ISO 3166-1 Alpha-2 country code strings to the `countryLookupFilter` attribute. Country codes are case-insensitive. You can specify a maximum of five country codes. Enable address lookup by including `showAddressLookup`.

```html
<aura:component>
  <aura:attribute name="countries" type="List" default="['US', 'JP', 'CN']" />

  <div style="max-width: 400px;">
    <lightning:inputAddress
      aura:id="myaddress"
      addressLabel="Address"
      streetLabel="Street"
      cityLabel="City"
      provinceLabel="State"
      countryLabel="Country"
      postalCodeLabel="Zip Code"
      countryLookupFilter="{! v.countries }"
      showAddressLookup="true"
    />
  </div>
</aura:component>
```

For a list of valid country codes, see [Google for Developers: countries.csv](https://developers.google.com/public-data/docs/canonical/countries_csv).

If you pass in an invalid country code or more than five codes, Google Maps Places API produces console errors and returns no results.

## Using Compact Address Fields

By default, the Street address field is a textarea field. Use compact address fields if you want to separate the Street address field into two input fields instead.

To display compact address fields, include the `showCompactAddress` attribute. Use `streetLabel` to provide a label for the first line of address, and use `subpremiseLabel` for the second line of address. You can add supplementary information on this field, such as a building number or unit name.

```html
<lightning:inputAddress
  showCompactAddress="true"
  addressLabel="Address"
  streetLabel="Street Line 1"
  subpremiseLabel="Street Line 2"
  cityLabel="City"
  countryLabel="Country"
  provinceLabel="Province"
  postalCodeLabel="Postal Code"
></lightning:inputAddress>
```

## Using the Compact Address Fields with Address Lookup

To enable compact address fields with address lookup, include the `showAddressLookup` and `showCompactAddress` attributes. These attributes enable the first street address field as a lookup field.

```html
<lightning:inputAddress
  showAddressLookup="true"
  showCompactAddress="true"
  addressLabel="Address"
  streetLabel="Street Line 1"
  cityLabel="City"
  countryLabel="Country"
  provinceLabel="Province"
  postalCodeLabel="Postal Code"
></lightning:inputAddress>
```

When you start typing an address in the lookup field, a dropdown menu displays matching addresses returned by the Google Maps Places API. Select an address from the dropdown to populate the address fields.

## Using the Subpremise Field with Address Lookup

Subpremise information includes apartment, unit, or floor number. To provide a label on the subpremise field, use the `subpremiseLabel` attribute. The second address field is used as the subpremise field.

You can provide a subpremise value using the `subpremise` attribute. The first input field continues to use `streetLabel`. The `subpremise` field doesn't require a value for submission.

```html
<lightning:inputAddress
  showAddressLookup="true"
  showCompactAddress="true"
  addressLabel="Address"
  streetLabel="Street Line 1"
  subpremiseLabel="Street Line 2"
  cityLabel="City"
  countryLabel="Country"
  provinceLabel="Province"
  postalCodeLabel="Postal Code"
></lightning:inputAddress>
```

Google Maps API currently supports subpremises for Australia, New Zealand, and Canada only. The placement of subpremise information is different for each country. For example, Australian addresses include the subpremise information as a prefix to street number, such as `2/1 Tully Road` where `2` is the subpremise. When you enter this address and select it from the search results, the street field is populated with the subpremise and street information while the subpremise field remains empty.

Populating the subpremise field using address lookup isn't currently supported. For example, US addresses include the subpremise after the street number, such as `123 Main St, Unit 10`. When you enter the address with a subpremise, the subpremise appears with the street address in the result list. However, selecting the address from the search result doesn't populate the subpremise field. The street field also doesn't preserve the subpremise, but you can enter it manually in the street or subpremise field.

## Validating Required Fields

When you set `required="true"`, a red asterisk is displayed on every address field to indicate that an entry in each field is required. An error message is displayed below a field if a user interacted with it and left it blank. The `required` attribute is not enforced and you must validate it before submitting a form that contains an address compound field.

Let's say you have a `lightning:button` component that calls the `handleClick` controller action. You can display the error message when a user clicks the button without providing a value on a field.

```javascript
({
  handleClick: function (cmp, event) {
    var address = cmp.find("myaddress");
    var isValid = address.checkValidity();
    if (isValid) {
      alert("Creating new address");
    } else {
      address.showHelpMessageIfInvalid();
    }
  },
});
```

**note:** The country you select determines the required fields.

## Working with Labels and Placeholders

A label is associated with an address field and it enables screen readers to navigate the form correctly. Include a label for each field you're using, with the following attributes.

- `addressLabel`
- `streetLabel`
- `cityLabel`
- `provinceLabel`
- `countryLabel`
- `postalCodeLabel`

You can hide the `addressLabel` visually and still make them accessible to screen readers by using `variant="label-hidden"`.

Additionally, the `showAddressLookup` boolean attribute creates a search field that doesn't have an associated label. See [Using Lookup to Find and Autofill an Address](#using-lookup-to-find-and-autofill-an-address) for more information.

Your Salesforce locale setting determines the order and layout of the address fields by default. Use the `locale` attribute to override the default. Specify any locale code from the list of [ Supported Number, Name, and Address Formats (ICU) ](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_locales.htm).

You can also use custom labels that display translated values. For more information, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/labels_intro.htm).

We recommend that you provide a label even when you provide placeholder text for an address field. Without field labels, users can lose context when the placeholder text disappears as they type in the field.

Specify placeholder text to give users a hint about the content they're expected to enter in the field. Avoid repeating the field label in the placeholder for better accessibility. Consider the width of your address field as the placeholder text is cut off if it's too long, especially on mobile devices.

Include an optional placeholder for each field you're using, with the following attributes.

- `addressLookupPlaceholder`
- `streetPlaceholder`
- `cityPlaceholder`
- `provincePlaceholder`
- `countryPlaceholder`
- `postalCodePlaceholder`

## Usage Considerations

Using `showAddressLookup` is not supported in Experience Builder sites, Lightning Out, Lightning Components for Visualforce, and standalone apps.

When working with address fields such as with the `MailingAddress` field on Salesforce records, consider using the record form components. The `lightning:recordForm`, `lightning:recordViewForm`, and `lightning:recordEditForm` components provide a form-based UI that's metadata-driven. The components are automatically wired up to your record data, labels, and field-level help text. For more information, see [Lightning Data Service](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/data_service.htm).

To create your own custom UI to work with Salesforce records, use `lightning:inputAddress` with the `force:recordData` component.

This component uses `button` elements for picklists to comply with the [Lightning Design System combobox blueprint](https://v1.lightningdesignsystem.com/components/combobox/#%22Input%22-markup) for select-only comboboxes.



**Specifications**



