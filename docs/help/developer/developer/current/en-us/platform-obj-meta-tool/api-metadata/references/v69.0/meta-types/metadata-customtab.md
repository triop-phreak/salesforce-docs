---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2984b22c4bca058ab4ce7d1b79af54b0319ab4ec121ebd91a7463338e53cafcc
title: CustomTab
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-customtab.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customtab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96ab37295a89a4444f96fe2223f191179d2aec17fd35d7f5cae288e010e2f476
products:
  - Salesforce Platform
---

# CustomTab

Represents a custom tab. Custom tabs let you display custom object data or other web content in Salesforce. When you add a custom tab to an app in Salesforce Classic, it appears as a tab. When you add a custom tab to an app in Lightning Experience, it appears as an item in the app’s navigation bar and in the App Launcher. When a tab displays a custom object, the tab name is the same as the custom object name. For page, s-control, or URL tabs, the name is arbitrary.

For more information, see Custom Tabs in Salesforce Help.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

The file suffix is `.tab`. There’s one file for each tab, stored in the `tabs` folder in the corresponding package directory.

**note:** Retrieving a component of this metadata type in a project makes the component appear in any Profile and PermissionSet components that are retrieved in the same package.

## Version

Tabs are available in API version 10.0 and later.

## Fields

### actionOverrides

- **Type:** [ActionOverride[]](./metadata-actionoverride.md)
- **Required:** No
- **Introduced:** API version 37.0
- **Description:** A list of the action overrides that are assigned to the tab. Only one override is allowed per `formFactor` for a given tab.

### auraComponent

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The name of the Aura component to display in this tab.

Only one of these fields can have a value set:
- **Possible values:**
  - **auraComponent**
  - **customObject**
  - **flexiPage**
  - **lwcComponent**
  - **page**
  - **scontrol**
  - **url**

### customObject

- **Type:** boolean (enumeration of type string)
- **Required:** No
- **Description:** Indicates whether this tab is for a custom object (`true`) or not (`false`). If set to `true`, the name of the tab matches the name of the custom object.

Only one of these fields can have a value set:
- **Possible values:**
  - **auraComponent**
  - **customObject**
  - **flexiPage**
  - **lwcComponent**
  - **page**
  - **scontrol**
  - **url**

### description

- **Type:** string
- **Required:** No
- **Description:** The optional description text for the tab.

### flexiPage

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The name of the Lightning page to display in this tab.

Only one of these fields can have a value set:
- **Possible values:**
  - **auraComponent**
  - **customObject**
  - **flexiPage**
  - **lwcComponent**
  - **page**
  - **scontrol**
  - **url**

### frameHeight

- **Type:** int
- **Required:** No
- **Description:** The height, in pixels of the tab frame. Required for s-control and page tabs.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The name of the tab. The value of this field depends on the type of tab, and the API version.

- For custom object tabs, the `fullName` is the developer-assigned name of the custom object (MyCustomObject__c, for example). For custom object tabs, this name must be the same as the custom object name, and `customObject` must be set to `true`.
- For web tabs, the `fullName` is the developer-assigned name of the tab (MyWebTab, for example).

The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

### hasSidebar

- **Type:** boolean
- **Required:** No
- **Description:** Indicates if the tab displays the sidebar panel.

### icon

- **Type:** string
- **Required:** No
- **Description:** The optional reference to the image document for the tab if the tab isn’t using one of the standard tab styles. This field is available in API version 14.0.

### label

- **Type:** string
- **Required:** No
- **Description:** The label of the tab, for web tabs only.

### lwcComponent

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The name of the Lightning web component to display in this tab.

Only one of these fields can have a value set:
- **Possible values:**
  - **auraComponent**
  - **customObject**
  - **flexiPage**
  - **lwcComponent**
  - **page**
  - **scontrol**
  - **url**

### motif

- **Type:** string
- **Required:** No
- **Description:** Required. The tab style for the color scheme and icon for the custom tab.

For example, “'Custom70: Handsaw,” is the handsaw icon.

Valid Values for this field are: Custom1:Heart, Custom2:Fan, Custom3:Sun, Custom4:Hexagon, Custom5:Leaf, Custom6:Triangle, Custom7:Square, Custom8:Diamond, Custom9:Lightning, Custom10:Moon, Custom11:Star, Custom12:Circle, Custom13:Box, Custom14:Hands, Custom15:People, Custom16:Bank, Custom17:Sack, Custom18:Form, Custom19:Wrench, Custom20:Airplane, Custom21:Computer, Custom22:Telephone, Custom23:Envelope, Custom24:Building, Custom25:Alarmclock, Custom26:Flag, Custom27:Laptop, Custom28:Cellphone, Custom29:PDA, Custom30:Radardish, Custom31:Car, Custom32:Factory, Custom33:Desk, Custom34:Insect, Custom35:Microphone, Custom36:Train, Custom37:Bridge, Custom38:Camera, Custom39:Telescope, Custom40:Creditcard, Custom41:Cash, Custom42:Treasurechest, Custom43:Jewel, Custom44:Hammer, Custom45:Ticket, Custom46:Stamp, Custom47:Knight, Custom48:Trophy, Custom49:CD/DVD, Custom50:Bigtop, Custom51:Apple, Custom52:Balls, Custom53:Bell, Custom54:Boat, Custom55:Books, Custom56:Bottle, Custom57:BuildingBlock, Custom58:Caduceus, Custom59:Can, Custom60:Umbrella, Custom61:Castle, Custom62:Chalkboard, Custom63:Chip, Custom64:Compass, Custom65:Cup, Custom66:Dice, Custom67:Gears, Custom68:Globe, Custom69:Guitar, Custom70:Handsaw, Custom71:Headset, Custom72:Helicopter, Custom73:HighwaySign, Custom74:HotAirBalloon, Custom75:IPPhone, Custom76:Keys, Custom77:Locked, Custom78:Map, Custom79:MeasuringTape, Custom80:Motorcycle, Custom81:MusicalNote, Custom82:Whistle, Custom83:Pencil, Custom84:Presenter, Custom85:RealEstateSign, Custom86:RedCross, Custom87:Safe, Custom88:Sailboat, Custom89:Saxophone, Custom90:Scales, Custom91:Shield, Custom92:Ship, Custom93:ShoppingCart, Custom94:Stethoscope, Custom95:Stopwatch, Custom96:StreetSign, Custom97:Thermometer, Custom98:Truck, Custom99:TVCRT, Custom100:TVWidescreen.

### page

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The name of the Visualforce page to display in this tab.

Only one of these fields can have a value set:
- **Possible values:**
  - **auraComponent**
  - **customObject**
  - **flexiPage**
  - **lwcComponent**
  - **page**
  - **scontrol**
  - **url**

### scontrol

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The name of the s-control to display in this tab.

Only one of these fields can have a value set:
- **Possible values:**
  - **auraComponent**
  - **customObject**
  - **flexiPage**
  - **lwcComponent**
  - **page**
  - **scontrol**
  - **url**

### splashPageLink

- **Type:** string
- **Required:** No
- **Description:** The custom link used as the introductory splash page when users click the tab. References a [HomePageComponent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-homepagecomponent.md).

### url

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The URL for the external web-page to embed in this tab.

Only one of these fields can have a value set:
- **Possible values:**
  - **auraComponent**
  - **customObject**
  - **flexiPage**
  - **lwcComponent**
  - **page**
  - **scontrol**
  - **url**

### urlEncodingKey

- **Type:** Encoding (enumeration of type string)
- **Required:** No
- **Description:** The default encoding setting is Unicode: `UTF-8`. Change it if you’re passing information to a URL that requires data in a different format. This option is available when the value `URL` is selected in the tab type.

## Declarative Metadata Sample Definition

The following is the definition of a tab:

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomTab xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Myriad Publishing</description>
    <frameHeight>600</frameHeight>
    <motif>Custom53: Bell</motif>
    <url>https://www.example.com</url>
    <urlEncodingKey>UTF-8</urlEncodingKey>
</CustomTab>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

