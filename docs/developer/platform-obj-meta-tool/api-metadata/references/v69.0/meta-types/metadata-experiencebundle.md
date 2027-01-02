---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9fa4bdc7bc8ed3bec5773609fe89bf84c4a3b57129bec4579d088c316698482
title: ExperienceBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-experiencebundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-experiencebundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 475dba4b3068d84f44abb5b20e0d7b6a2202727da88551c056ffe5d3f1098005
products:
  - Salesforce Platform
---

# ExperienceBundle

Represents a text-based code structure of the settings and site components, such as pages, branding sets, and themes that make up an Experience Builder site. Developers can quickly update and deploy Experience Builder sites *programmatically* using their preferred development tools.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExperienceBundle components have the suffix `.json` and are stored in the `experiences` folder when retrieved. Each Experience Builder site in your org has its own folder. Each of these folders contains other folders for the supported properties.

The ExperienceBundle can contain one or more site definitions under the `experiences` folder. Each site definition has resource folders for brandingSets, config, routes, themes, variations, and views, each with additional, related configuration information in JSON files. Here’s an example site definition, showing the resource folders.

Three-level folder structure

## Version

Introduced in API version 46.0.

## Special Access Rules

To use the ExperienceBundle metadata type for Aura-based Experience Builder sites, from Setup, enter `Digital Experiences` in the Quick Find box, and then select **Settings**. Select **Enable ExperienceBundle Metadata API**, and save your changes. LWR sites use ExperienceBundle by default.

## Fields

### experienceResources

- **Type:** [ExperienceResources](#experienceresources-type)
- **Required:** No
- **Description:** The list of resources in this ExperienceBundle. Each resource represents an artifact of a site such as brandingSets, config, routes, themes, variations, and views.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Represents the name of the ExperienceBundle.

### type

- **Type:** SiteType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Identifies the kind of site. Only Experience Builder sites are supported, using the value `ChatterNetworkPicasso`.

### urlPathPrefix

- **Type:** string
- **Required:** No
- **Description:** Specify a URL prefix for an Experience Builder site. For example, in the site URL SitesSubdomainName.force.com/customers, customers is the UrlPathPrefix.**Sample meta.xml file**

```
<?xml version="1.0" encoding="UTF-8"?>
<ExperienceBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>SampleStarterSite2</label>
    <type>ChatterNetworkPicasso</type>
    <urlPathPrefix>SampleStarterSite2/s</urlPathPrefix>
</ExperienceBundle>
```

**note:** For authenticated LWR sites created before Winter ’23 and Aura sites, the URL path prefix ends in /s, and the part of the path without the /s must match the Network metadata type’s URL. For unauthenticated LWR sites and authenticated LWR sites created after Winter ’23 through Experience Builder or Connect API, this path doesn’t contain /s, and the path can be anything as long as there’s no conflict.

## ExperienceResource Type

Represents specific site information included in the ExperienceBundle.

Each type has a folder in the structure. Each folder contains one or more files providing information about that type and the site. Each corresponds to a specific folder and file in the ExperienceBundle.

### Fields

#### fileName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of resource file.

#### format

- **Type:** string
- **Required:** Yes
- **Description:** Required. Only `JSON` is allowed.

#### source

- **Type:** base64Binary
- **Required:** No
- **Description:** The `JSON` content of each file.

#### type

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of the resource.
- **Possible values:**
  - **brandingSets**
  - **config**
  - **routes**
  - **themes**
  - **views**

## ExperienceResources Type

Represents a list of sites in the bundle.

### Fields

#### experienceResource

- **Type:** [ExperienceResource[]](#experienceresource-type)
- **Required:** No
- **Description:** The list of resources in this ExperienceBundle. Each resource represents a property for the site, such as brandingSets, config, routes, themes, and views.

## Declarative Metadata Sample Definition

Here’s an example of an ExperienceBundle declaration. For individual folder and file examples for the bundled code, see brandingSets, config, routes, themes, variations, and views.

```
<xsd:complexType name="ExperienceBundle">
    <xsd:complexContent>
        <xsd:extension base="tns:Metadata">
            <xsd:sequence>
                <xsd:element name="experienceResources" minOccurs="0" type="tns:ExperienceResources"/>
                <xsd:element name="label" type="xsd:string"/>
                <xsd:element name="type" type="tns:SiteType"/>
            </xsd:sequence>
        </xsd:extension>
    </xsd:complexContent>
</xsd:complexType>
    <xsd:complexType name="ExperienceResources">
        <xsd:sequence>
            <xsd:element name="experienceResource" minOccurs="0" maxOccurs="unbounded" type="tns:ExperienceResource"/>
        </xsd:sequence>
    </xsd:complexType>
<xsd:complexType name="ExperienceResource">
    <xsd:sequence>
        <xsd:element name="fileName" type="xsd:string"/>
        <xsd:element name="format" type="xsd:string"/>
        <xsd:element name="source" minOccurs="0" type="xsd:base64Binary"/>
        <xsd:element name="type" type="xsd:string"/>
    </xsd:sequence>
</xsd:complexType>
```

## Folders and Bundled Definitions

Each ExperienceBundle includes folders and associated data that is contained in JSON files.

## brandingSets Folder

This folder contains one JSON file per branding set, named `brandingSets_name.json`. Each file has the same structure and properties.

**`<brandingSets_name>.json`**

| Property | Type | Description |
| --- | --- | --- |
| `brandingSetType` | string | Required in LWR sites. Not applicable for Aura sites. Represents whether the color palette stored in the branding set is for the entire site or a specific section. You can’t change one branding set type to another. Available in API Version 52.0 and later.<br>Valid values are:<br><ul><li>`APP`: The branding set applies to the entire site. There can be only one branding set of this type.</li><li>`SCOPED`: The branding set applies to a specific section.</li></ul> |
| `definitionName` | string | Required. Represents the name for the branding set that is used in grouping branding sets under a theme. Defined as `theme`:branding-`theme`.<br>For example, if the site theme is Stella, the `definitionName` would be `stella:branding-stella`.<br>In addition, there are several standard templates that have unique naming:<br><ul><li>Customer Account Portal uses `cpt:branding-cpt`</li><li>Customer Service uses `service:branding-service`</li><li>Help Center uses `helpCenter:branding-helpCenter`</li><li>Partner Central uses `prm:branding-prm`</li><li>Build Your Own uses `starter:branding-starter`</li></ul><br>> **Note:** The combination of `definitionName` + `label` must be unique in your org. |
| `id` | UUID | Represents the component’s GUID. |
| `label` | string | Represents the name of the branding set.<br>> **Note:** The combination of `definitionName` + `label` must be unique in your org. |
| `type` | string | Represents the component type. The only supported value is `brandingSet`. |
| `values` | map | Required. Represents a map of branding values that can be applied to a site. |

```
{
 "values" : {
 "HeaderBackgroundColor" : "#FFFFFF",
 "TextTransformStyle" : "none",
 "BorderColor" : "#D4D4D4",
 "DetailTextColor" : "#5A5A5A",
 "HeaderFonts" : "Ek Mukta",
 "CardBackgroundColor" : "rgba(255, 255, 255, 0)",
 "LoginBackgroundColor" : "#F4F4F4",
 "_ActionColorTrans" : "rgba(25, 124, 190, 0.9)",
 "LoginBackgroundImage" : "../../../../sfsites/picasso/core/external/salesforceIdentity/images/background.jpg?v=1",
 "PageBackgroundColor" : "#F5F7FA",
 "_HeaderTextColor" : "rgba(34,34,34,.8)",
 "_NavigationMenuHoverColor" : "rgba(255,255,255,.2)",
 "_HeaderInputBackgroundColor" : "rgba(255,255,255,.4)",
 "TextColor" : "#222222",
 "NavigationMenuTextColor" : "#222222",
 "_HeaderPlaceholderTextColor" : "rgba(85,85,85,.8)",
 "_OverlayTextColorShadow" : "#000000",
 "ActionColor" : "#0099DE",
 "CompanyLogo" : "",
 "_LinkColorDarker" : "#135F90",
 "_ActionColorDarker" : "#135F90",
 "_HoverColor" : "rgba(25, 124, 190, 0.05)",
 "ErrorFontColor" : "#ff9e9e",
 "OverlayTextColor" : "#FFFFFF",
 "PrimaryFont" : "Ek Mukta",
 "LinkColor" : "#3558D6"
 },
 "definitionName" : "cpt:branding-cpt",
 "label" : "Customer Account Portal",
 "id" : "283407c3-5938-4a6b-b97f-621cda6968c8",
 "type" : "brandingSet"
 }
```

## config Folder

The `config` folder contains several JSON files.

- `sitename.json`
- `languages.json`
- `nativeConfig.json`
- `page_name.json`
 > **Note:** One for each single-page application in the site: `loginAppPage.json` and `mainAppPage.json`

**`sitename.json` File Properties**

| Property | Type | Description |
| --- | --- | --- |
| `authenticationType` | string | For LWR sites, indicates whether guest users have access to the site.<br>> **Note:** For Aura sites, use `isAvailableToGuests` instead.<br>Valid values are:<br><ul><li>`AUTHENTICATED`: The site isn’t public. Only authenticated users can access the site after logging in.</li><li>`AUTHENTICATED_WITH_PUBLIC_ACCESS_ENABLED`: The site is an authenticated site, but the **Public can access the site** checkbox is enabled in Experience Builder in **Settings** **General** . Guest users can access the site.</li><li>`UNAUTHENTICATED`: The unauthenticated site is publicly available to anyone on the web, and doesn’t support login or authentication. Guest users can access the site. `UNAUTHENTICATED` isn’t supported for LWR sites created after Winter ’23 through Experience Builder or Connect API. To allow guest user access, we recommend using `AUTHENTICATED_WITH_PUBLIC_ACCESS_ENABLED`.</li></ul><br>Available in API version 51.0 and later. |
| `forgotPasswordRouteId` | UUID | Represents the ID of the route to use when a user forgets their password.<br>> **Note:** Unsupported if the active Experience Builder template for the site doesn't support login (such as Help Center). |
| `isAvailableToGuests` | boolean | For Aura sites, indicates whether public users have access to the site (`true`) or not (`false`). The default value is `false`.<br>> **Note:** For LWR sites, use `authenticationType` instead. |
| `isFilteredComponentsView` | boolean | Indicates whether the list of components is filtered based on the current page type (`true`) or not (`false`). Some components require specific parameters from the page and don't work unless you manually configure them. The default value is `false`. |
| `isLockerServiceEnabled` | boolean | Indicates whether Lightning Locker is enabled (`true`) or disabled (`false`). The default value is `true`.<br>Available in API version 55.0 and later. |
| `isProgressiveRenderingEnabled` | boolean | Indicates whether the display order of page components is prioritized (`true`) or not (`false`). The default value is `false`. |
| `loginAppPageId` | UUID | Represents the ID of the login page. Unsupported if the active Experience Builder template for the site doesn't support login (such as Help Center). |
| `mainAppPageId` | UUID | Required. Represents the ID of the main page. |
| `preferredDomain` | string | Represents the name of the domain to use for indexing a site’s pages. Improves search engine results.<br>Available in API version 48.0 and later. |
| `preferredDomainId` | string | Represents the domain to use for indexing a site’s pages. Improves search engine results.<br>Removed in API version 48.0. Use `preferredDomain` instead. |
| `selfRegistrationRouteId` | UUID | Represents the ID of the login route to use for self-registration. Unsupported if the active Experience Builder template for the site doesn't support login (such as Help Center). |
| `type` | string | Represents the component type. The only supported value is `site`. |

**trustedSitesForScript container**

When implemented, there’s one `trustedSitesForScript` container in `sitename.json`.

| Property | Type | Description |
| --- | --- | --- |
| `id` | UUID | Represents the component's GUID. |
| `isActive` | boolean | Indicates if allowlisted item is active (`true`) and must be respected or inactive (`false`) and must not be treated as an allowlisted source. Default is `false`. |
| `trustedSiteName` | string | Name of the allowlisted source as it appears in the UI. |
| `trustedSiteUrl` | string | The fully qualified URL of the allowlisted source. |
| `type` | string | Represents the component type. The only supported value is `trustedSitesForScripts`. |

```
{
 "isAvailableToGuests" : false,
 "isFilteredComponentsView" : false,
 "mainAppPageId" : "df9907cb-6e68-4ca1-8bb2-51173ca5374e",
 "loginAppPageId" : "58e9939a-84b2-498d-bbc5-7a89d89087fa",
 "selfRegistrationRouteId" : "ad5c8bf1-297f-4ad3-b47c-0e35d85f10ef",
 "forgotPasswordRouteId" : "e3139f6f-44d8-4eec-be9d-3609ce063039",
 "isProgressiveRenderingEnabled" : false,
 "preferredDomain" : "none",
 "selfRegistrationRouteId" : "b8fe8ab1-f266-41e1-a63b-4791165f3c1d",
 "trustedSitesForScript" : [ {
 "id" : "92c489e2-0b7b-4a48-9c88-bef7e8fe6f1b",
 "isActive" : true,
 "trustedSiteName" : "test",
 "trustedSiteUrl" : "https://123.com",
 "type" : "trustedSitesForScripts"
 }, {
 "id" : "92c489e2-0b7b-4a48-9c88-bef7e8fe6f1c",
 "isActive" : true,
 "trustedSiteName" : "test1",
 "trustedSiteUrl" : "https://1234.com",
 "type" : "trustedSitesForScripts"
 } ],
 "type" : "site"
}
```

**`languages.json` File Properties**

| Property | Type | Description |
| --- | --- | --- |
| `defaultCode` | string | Required. Represents the base language code plus the country code where used. |
| `defaultLabel` | string | Required. Defines the display label for the language. |
| `id` | UUID | Represents the component's GUID. |
| `type` | string | Represents the component type. The only supported value is `languageContainer`. |

There’s one section per supported language as a container in `languages.json`

**language container**

| Property | Type | Description |
| --- | --- | --- |
| `countryCode` | string | Represents the country code of the selected language. This string can be empty. It applies only when the selected language has variations depending on the country, like Arabic (Algeria) and Arabic (Bahrain). In this case, use `countryCode` to distinguish between them.<br>For example:`{ languageCode" : "ar", "CountryCode" : "DZ", "Label" : "Arabic (Algeria) (DZ)",}, { "Code" : "ar", "CountryCode" : "BH", "Label" : "Arabic (Bahrain) (BH)",}` |
| `fallbackLanguageId` | UUID | Represents the language to use when no content is available for the selected language. For example, if a site visitor chooses **Japanese** from the language selector, but there’s no content for that page in Japanese, then content is displayed in the fallback language.<br>Only one level of fallback is allowed for LWR sites. Here are examples for an LWR site where English is the default language, and Spanish, French, and Finnish are available site languages.<br><ul><li>Not allowed: Spanish falls back to French, and French falls back to Finnish. This configuration includes two levels of fallback.</li><li>Allowed: Spanish falls back to French, and French falls back to English. This configuration is allowed because English is the site’s default language.</li><li>Allowed: Spanish falls back to French, and French has no fallback. This configuration includes only one level of fallback.</li></ul> |
| `id` | UUID | Represents the component's GUID. |
| `isActive` | boolean | Indicates whether a language is available to site visitors in the language selector (`true`) or not (`false`). The default value is `true`. |
| `label` | string | Defines the display label for a language. The display label appears in any language selector components that you add to your site and in the language selector in Experience Builder. |
| `languageCode` | string | Represents the language code for the selected language. |
| `type` | string | Represents the component type. The only supported value is `language`. |

```
{
 "defaultCode" : "en_US",
 "defaultLabel" : "English (US)",
 "id" : "04597c83-0b9d-4f16-9f4d-4ec28bd553b4",
 "type" : "languageContainer",
 "languages" : [ {
 "languageCode" : "af",
 "countryCode" : "",
 "isActive" : true,
 "label" : "Afrikaans",
 "fallbackLanguageId" : "c6e7fe67-55e0-47b3-ad58-bf49539249f0",
 "id" : "22036d6f-11ce-4f7b-b7f0-f2c409f817ea",
 "type" : "language"
 }
 ]
 }
```

The page file represents single-page applications in the site. One file per page, named `page_name.json`.

**note:** Each Experience Builder site is actually a single-page application, which is a web app that loads a single `HTML` page. Single-page applications use multiple views to update the page dynamically as the user interacts with it.

**`nativeConfig.json` File Properties**

| Property | Type | Description |
| --- | --- | --- |
| `showHamburgerMenu` | boolean | Required. Controls whether the hamburger menu is shown. |
| `mobilePublisherAppUpdateConfig` | boolean | Required. Controls whether and which App Version Update message is shown. To avoid service disruptions, users must be on the app version that supports enhanced domains. |
| `id` | UUID | Represents the component's GUID. |
| `type` | string | Represents the component type. The only supported value is `nativeConfig`. |

```
{
 "id": "a70a0e5e-0400-4531-94dc-8f587daa5946",
 "nativeMobileNavConfig": {
 "showBackButton": true,
 "showHamburgerMenuWithBackButton": false
 },

 "mobilePublisherAppUpdateConfig": {
 "enableAppUpdate" : true,
 "forceAppUpdate" : true,
 "minVersion" : {
 "ios" : {
 "version" : "10.0"
 },
 "android" : {
 "version" : "10.1"
 }
 }
 },
 "nativeTabMenu": {
 "branding": {
 "iconTintColorUnselected": "#C9C5C5",
 "barTintColor": "#FF00FF",
 "iconTintColor": "#555321"
 },
 "menuItems": [
 {
 "iconAsset": "icon_homepng",
 "targetUrl": "/"
 },
 {
 "name": "Test",
 "iconAsset": "icon_filespng",
 "targetUrl": "/files"
 }
 ]
 },
 "showNavMenu": true,
 "type": "nativeConfig"
}
```

**nativeMobileNavConfig container**

A required container for the configuration for the Native Navigation Bar component.

| Property | Type | Description |
| --- | --- | --- |
| `showBackButton` | boolean | Controls whether the Back button is shown on iOS devices. |
| `showHamburgerMenuWithBackButton` | boolean | Controls whether the hamburger menu is shown, in addition to the Back button, on iOS devices. |

**mobilePublisherAppUpdateConfig container**

A required container for the configuration of the App Version Update message.

| Property | Type | Description |
| --- | --- | --- |
| `enableAppUpdate` | boolean | Controls whether the App Version Update message is shown, to encourage users to update by giving them a choice of whether to do so.<br>Set the properties to `"enableAppUpdate" : true`, and `"forceAppUpdate" : false` to show the message that encourages your users to update.<br>If you don’t want to show an update message, for example if all your users are on the correct version or your site uses a custom domain, set the property to `"enableAppUpdate" : false`, and don’t use the `forceAppUpdate` property. |
| `forceAppUpdate` | boolean | Controls whether the App Version Update message to require users to update is shown.<br>Set the properties to `"enableAppUpdate" : true`, and `"forceAppUpdate" : true` to show the message that requires your users to update. |
| `minVersion` | string | Controls the iOS and Android Minimum App Versions. These property values are currently hard coded to ensure that the app versions supporting enhanced domains are used. |

**nativeTabMenu container**

A required container for the configuration of the hamburger menu and Back button behavior.

| Property | Type | Description |
| --- | --- | --- |
| `branding` | map | Settings for the Native Navigation Bar component branding. Valid keys are:<br><ul><li>iconTintColorUnselected</li><li>iconTintColor</li><li>barTintColor</li></ul><br>Supply a valid 6 digit hexadecimal as the value for all properties. |
| `menuItems` | list | Items which must be displayed in the Native Navigation Bar component. |

**menuItems container**

A container within the nativeTabMenu container that specifies the items displayed in the tab bar of the Native Navigation Bar component.

| Property | Type | Description |
| --- | --- | --- |
| `name` | string | Optional. The label of the tab bar menu item. |
| `targetUrl` | string | Required. The relative URL to which the tab bar menu item points. |
| `iconAsset` | string | Required. Name of the ContentAsset to use for the tab bar menu item. |

**`page_name.json` File Properties**

| Property | Type | Description |
| --- | --- | --- |
| `cmsSettings` | map | Settings for the CMS Connect header and footer. Valid values are:<br><ul><li>`headerName`</li><li>`headerUrl`</li><li>`headerPersonalization`</li><li>`footerName`</li><li>`footerUrl`</li><li>`footerPersonalization`</li></ul><br>Both source and target org must have the CMSConnect and CMSPersonalization org perms enabled for settings to be retrieved. |
| `currentThemeId` | UUID | Required. Represents the UUID of the site's current theme. This field is available for `mainAppPage.json` and `loginAppPage.json` (where applicable). |
| `headMarkup` | string | Required. Allows the addition of custom markup to the site's main page `<head>` tag. Similar to using **Experience Builder** **Setting** **Advanced** **Head Markup** See [Salesforce Help for markup guidance](https://help.salesforce.com/articleView?id=community_builder_page_head.htm&type=5). |
| `id` | UUID | Required. Represents the component's GUID. |
| `isRelaxedCSPLevel` | boolean | Controls the ability to run scripts and script access to third-party hosts. The default is `false`. This field is available for `mainAppPage.json` and `loginAppPage.json` (where applicable). |
| `label` | string | Required. Represents the name of the page. |
| `templateName` | string | Required. The unique developer name of the template. Allowed values include:<br><ul><li>CPT Community Template (which represents the Customer Account Portal template)</li><li>Help Center Template (which represents the Help Center template)</li><li>microsite-template-marketing (which represents the Microsite (LWR) template</li><li>PRM Community Template (which represents the Partner Central template)</li><li>Service Community Template (which represents the Customer Service template)</li><li>Starter Template (which represents the Build Your Own (Aura) template)</li><li>talon-template-byo (which represents the Build Your Own (LWR) template)</li><li>`Custom_template_name` (which is the name of a customized template that was exported as a Bolt Solution)</li></ul><br>Alternatively, you can retrieve a list of allowed template name values using Connect REST API. See [Experience Builder Templates](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_communities_templates.htm) in the Connect REST API Developer Guide. |
| `type` | string | Required. Represents the component type. The only supported value is `appPage`. |

```
{
 "headMarkup" : null,
 "isRelaxedCSPLevel" : false,
 "templateName" : "Starter Template",
 "cmsSettings" : { },
 "currentThemeId" : "ff52089c-6ad9-4dd9-b5b5-251d4a117ce3",
 "label" : "main",
 "id" : "df9907cb-6e68-4ca1-8bb2-51173ca5374e",
 "type" : "appPage"
}
```

## routes Folder

The `routes` folder contains one JSON file per page, named `<page_name>.json`.

**`<page_name>.json`**

| Property | Type | Description |
| --- | --- | --- |
| `activeViewId` | UUID | Required. Represents the default view of the route. Used when there are no defined audiences or the user doesn’t match any audience.<br>Available in API version 48.0 and later. |
| `appPageId` | UUID | Required. Represents the single page application (SPA) page for the route. It points to either `main.json` or `login.json`. |
| `configurationTags` | string[] | Required. Represents the configuration tags for the route. The only supported value is `allow-in-static-site`. Available in API Version 51.0 and later.<br>> **Note:** This is an internal property and must not be edited. |
| `devName` | string[] | Required. Represents the unique API name that’s defined when creating a new route. Available in API version 59.0 and later. |
| `id` | UUID | Required. Represents the component GUID. Inherited from the component. |
| `label` | string | Required. Represents the name of the route. Inherited from the component. |
| `objectApiName` | string | Required. The name of the custom object API. (Not available for standard objects.) |
| `pageAccess` | string | Required. Identifies the status of a route as public or private. When set to the default value `UseParent`, the status of the site determines the status of the route. Not editable from the user interface for routes that are always private. Valid values are `UseParent`, `Public`, and `RequiresLogin`. |
| `routeType` | string | Required. Identifies the type of route. Value is unique among all routes that share the same SPA page. The value in `viewType` must match. |
| `type` | string | Required. Represents the component type. The only supported value is `route`. |
| `urlPrefix` | string | Required. Represents the base URL for the route. |

```
{
 "urlPrefix" : "",
 "appPageId" : "b5fe94e2-071f-47b2-b76d-427a624cb407",
 “configurationTags” : “allow-in-static-site”
 "routeType" : "home",
 "pageAccess" : "UseParent",
 "label" : "Home",
 "id" : "c7263124-7bc4-4147-a39a-25fe7e305b98",
 "type" : "route"
}
```

## themes Folder

The `themes` folder contains one JSON file per theme named `theme_name.json`.

**`theme_name.json`**

| Property | Type | Description |
| --- | --- | --- |
| `activeBrandingSetId` | UUID | The id of the branding set currently in use. The branding set's `definitionName` must match the theme's `brandingSetReference`. |
| `customCSS` | string | Custom CSS for pages created in the Experience Builder template. |
| `developerName` | string | Required. The unique developer name of the theme. Most themes derive their names directly, for example Jepson uses `jespon` for its `developerName`.<br>Standard templates have unique values:<br><ul><li>`cpt` for Customer Account Portal</li><li>`service` for Customer Service</li><li>`helpCenter` for Help Center</li><li>`prm` for Partner Central</li><li>`starter` for Build Your Own</li></ul> |
| `id` | UUID | Required. Represents the component's GUID. |
| `label` | string | Represents the name of the theme. |
| `layouts` | map | Required. Maps `ThemeLayoutType` to UUID, and contains the definition of the ThemeLayout. Login and Inner theme layouts are always required. |
| `type` | string | Required. Represents the component type. The only supported value is `theme`. |

```
{
 "developerName" : "cpt",
 "layouts" : {
 "Login" : "12162c3e-06ac-43a9-adc7-db36ae5140b0",
 "Inner" : "c09d58be-0622-4fc4-806a-ed34174929f9"
 },
 "customCSS" : "",
 "activeBrandingSetId" : "283407c3-5938-4a6b-b97f-621cda6968c8",
 "label" : "Customer Account Portal",
 "id" : "ff52089c-6ad9-4dd9-b5b5-251d4a117ce3",
 "type" : "theme",
 "views" : [ {
 "componentName" : "salesforceIdentity:loginBody2",
 "label" : "Login",
 "id" : "12162c3e-06ac-43a9-adc7-db36ae5140b0",
 "type" : "view",
 "regions" : [ {
 "regionName" : "header",
 "id" : "f8354922-11f2-495d-9d89-0a51943af2b0",
 "type" : "region",
 "components" : [ ]
 } ]
 } ]
}
```

**note:** Views can be children of a theme. These children are structured the same as views in the views folder.

## variations Folder

Experience variations let you change the default behavior of the Experience Builder site based on the audience. The `variations` folder contains one JSON file per experience variation. The file is named `experienceVariation_name.json`.

**note:** - Experience variations are available in API version 47.0 and later.
- The name of your JSON file must match the `developerName` of your variation to avoid issues when deploying a site more than one time.

Four distinct types of variations are supported: branding sets, page variations, component visibility, and component attributes. The different variations are indicated through the `componentVariant` container.

For example, you want the site to show a page variation for the home page when a user meets certain audience criteria. To achieve this, create an audience and then target that audience to your experience variation using `targetId` in the `componentVariant` container of the experience variation definition file.

**`experienceVariation_name.json`**

| Property | Type | Description |
| --- | --- | --- |
| `componentVariants` | list | Required. A list of component variants that belong to this experience variation.<br>> **Note:** Only one component variant per experience variation is allowed. |
| `developerName` | string | Required. The unique developer name of the experience variation. This name is used in the `targetValue` field of a Personalization API target and can’t be updated after it’s set.<br>> **Note:** For more information, see [Audience](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-audience.md). |
| `id` | UUID | Required. Represents the GUID of the component. |
| `type` | string | Required. Represents the type of the component. The only supported value is `experienceVariation`. |

When implemented, there’s one container in each `experienceVariation_name.json` file describing the variation.

**componentVariant container**

| Property | Type | Description |
| --- | --- | --- |
| `id` | UUID | Required. Represents the GUID of the component. |
| `propertyOverrides` | map | Required. Defines the property overrides for the given theme, route, or component `targetId`.<br>For example, if the `targetId` is pointing to a theme, you can override the `defaultBrandingSet` property of the theme to use a different branding set for this experience variation.<br>Supported property overrides:<br>- **`activeBrandingSetId`**: Defines which branding set to use when `targetId` is a theme. Uses the format: ``` "activeBrandingSetId" : "ID_of_brandingset" ``` - **`activeViewId`**: Defines which page variation to use when `targetId` is a route. Uses the format: ``` "activeViewId" : "ID_of_view" ``` - **`componentAttributes`**: Supported only for CMS Collection components and navigation components, such as Navigation Menu or Tile Menu. Components can be placed in header and footer regions, and also in the view body. <ul><li>Defines which navigation linkset to display when `targetId` is a navigation component.<br>The value of the property is a JSON container with a single key-value pair denoting the attribute and the value of the attribute.<br>`NavigationMenuEditorRefresh` is the only supported attribute. Uses the format:<br>``` "componentAttributes" : { "NavigationMenuEditorRefresh" : "linkset_name" } ```</li><li>Defines which content collection to display when `targetId` is a CMS Collection component.<br>The value of the property is a JSON container with a single key-value pair denoting the path to the attribute and the value of the attribute. `config/dataProviderDefinition/attributes/dataProviderInfo/apiName` is the only supported attribute. Uses the format:<br>``` "componentAttributes" : { "config/dataProviderDefinition/attributes /dataProviderInfo/apiName":"collection_name" } ```</li></ul> - **`isVisible`**: Defines whether a component is visible for the audience when `targetId` is a component. Unsupported for components in header or footer regions. Uses the format: ``` "isVisible": boolean ```<br>> **Note:** - Only one entry in the map is allowed. > - For a component, you can vary either its visibility or attributes but not both together. |
| `targetId` | UUID | Required. The UUID of the item whose properties you’re overriding. Must be the ID of a theme, route, or component. |
| `type` | string | Required. Represents the type of the component. The only supported value is `experienceVariation`. |

**Example of an experience variation for a branding set**

```
{
 "id": "64e93604-78fa-11e9-8f9e-2a86e4085a59",
 "developerName": "BrandingVariation",
 "type": "experienceVariation",
 "componentVariants": [{
 "id": "4bf0af78-8d73-11e9-bc42-526af7764f64",
 "type": "componentVariant",
 // Theme UUID
 "targetId": "c810858e-78fa-11e9-8f9e-2a86e4085a59",
 "propertyOverrides": {
 // Brandingset UUID
 "activeBrandingSetId": "be9f4760-78fa-11e9-8f9e-2a86e4085a59" 
 }
 }]
}
```

**Example of an experience variation for a page variation**

```
{
 "id": "64e93604-78fa-11e9-8f9e-2a86e4085a59",
 "developerName": "PageVariation",
 "type": "experienceVariation", 
 "componentVariants": [{
 "id": "4bf0af78-8d73-11e9-bc42-526af7764f64",
 "type": "componentVariant",
 // Route UUID
 "targetId": "c810858e-78fa-11e9-8f9e-2a86e4085a59", 
 "propertyOverrides": {
 // View UUID
 "activeViewId": "be9f4760-78fa-11e9-8f9e-2a86e4085a59"
 }
 }]
}
```

**Example of an experience variation for component visibility**

```
{
 "id": "64e93604-78fa-11e9-8f9e-2a86e4085a59",
 "developerName": "ComponentVisibilityVariation",
 "type": "experienceVariation",
 "componentVariants": [{
 "id": "4bf0af78-8d73-11e9-bc42-526af7764f64",
 "type": "componentVariant",
 // Component UUID
 "targetId": "c810858e-78fa-11e9-8f9e-2a86e4085a59", 
 "propertyOverrides": {
 "isVisible": true
 }
 }]
}
```

**Example of a component variation for a CMS Collection component**

```
{
 "id" : "6ce1260f-cb01-45a0-8947-f2d85602a3db"
 "developerName": "Home_CMS_Collection_Component_Properties",
 "type": "experienceVariation",
 "componentVariants": [{
 "id" : "3gh1260f-cb01-45a0-8947-f2d92037a4db"
 "type": "componentVariant",
 "targetId": "d77369e6-7230-43e7-9b59-6e91c47b3273",
 "propertyOverrides": {
 "componentAttributes": {
 "config/dataProviderDefinition/attributes/dataProviderInfo/apiName":"SilverCollection"
 }
 },
 }],
}
```

**Example of a component variation for Navigation Menu component**

```
{
 "id" : "8cf943b8-525d-4c13-a719-6ebc7d61a81e",
 "developerName" : "Default_Navigation_Menu_Component_Properties", 
 "type" : "experienceVariation",
 "componentVariants" : [{
 "id" : "5be1260f-cb01-45a0-8947-f2d85602a4db",
 "type" : "componentVariant",
 "targetId" : "fdf9eb51-ddc5-4e79-9ea8-5b94f5ca8db4",
 "propertyOverrides" : {
 "componentAttributes" : {
 "NavigationMenuEditorRefresh" : "NavMenu1"
 }
 },
 }],
}
```

## views Folder

The `views` folder contains several JSON files that each define a view. Each Experience Builder site is built from single-page applications, which are web apps that load a single HTML page. Single-page applications consist of multiple views that update the page dynamically as the user interacts with it.

A view is made up of regions that contain other regions or components in the rendered page for the user. Within the `views` folder there’s one file per view, named `view_name.json`.

**note:** Single-page applications in your site are defined in the page files of the `config` folder.

**`view_name.json`**

| Property | Type | Description |
| --- | --- | --- |
| `appPageId` | UUID | Required. Single page application (SPA) page ID of the view. It points to either `main.json` or `login.json`. |
| `componentName` | string | Required. The FQN of the layout component. The component must implement `forceCommunity:layout` or, for theme layouts, `forceCommunity:themeLayout` |
| `id` | UUID | Required. Represents the GUID of the component. |
| `label` | string | Required. The name that appears in **Experience Builder** **Settings** **Theme** **Configure** . |
| `themeLayoutType` | string | Theme layout type of the view (exposed only for views). |
| `type` | string | Required. Represents the type of the component. The only supported value is `view`. |
| `viewType` | string | Required. Matches `routeType` for the route. |

There are one or more regions as a container in each `<view_name>.json`

**region container**

| Property | Type | Description |
| --- | --- | --- |
| `id` | UUID | Required. Represents the component GUID. |
| `regionLabel` | string | Specifies region labels for tabs.<br>> **Note:** This property is present only for tab regions that are children of a component. |
| `regionName` | string | Required. Matches the design attribute in the design file of the layout component. |
| `type` | string | Required. Represents the component type. The only supported value is `region`. |

Each `<view_name>.json` file contains a hidden region called `sfdcHiddenRegion`. The hidden region contains a component that represents the SEO assistant component. In Aura sites, the component’s definition is `forceCommunity:seoAssistant`, and in LWR sites, the component’s definition is `community_builder:seoAssistant`. This component corresponds to the SEO page properties that you can configure in Experience Builder and isn’t visible on your pages. To improve search engine results, use the SEO assistant component to set the `customHeadTags`, `description`, and `pageTitle` properties for your public and custom site pages. You can’t edit the other properties associated with the SEO assistant component. To learn more about what the title, description, and custom head tags properties represent and which head tags are allowed, see [SEO Page Properties in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.networks_seo_tags.htm&type=5).

There are one or more components as a container in the region section of each `<view_name>.json`

**component container**

| Property | Type | Description |
| --- | --- | --- |
| `componentAttributes` | HashMap | Required. The design attribute values of the component. |
| `componentName` | string | Required. The FQN of the component. Only components that can be used in the component panel in Experience Builder can be used in this field. |
| `id` | UUID | Required. Represents the component GUID.<br>> **Note:** If you add a component to ExperienceBundle, you can enter any value because the system automatically generates a UUID for the component when deployed. |
| `renderPriority` | enums.priority | Sets priority value for progressive rendering of the component. Possible Values: `HIGHEST`, `HIGH`, `NEUTRAL`<br>> **Note:** Only evaluated if the site has progressive rendering turned on in **Experience Builder** **Settings** **Advanced** . |
| `renditionMap` | HashMap | Map of different rendition keys to UUIDs of RenditionComponents. |
| `scopedBrandingSetID` | UUID | Required for LWR sites. Not applicable for Aura sites. Represents the ID of a branding set for a specific `community_layout:section` component. Available in API Version 52.0 and later. |
| `type` | string | Required. Represents the component type. The only supported value is `component`. |

Each component can have a rendition container in each `<view_name>.json`

**rendition container**

| Property | Type | Description |
| --- | --- | --- |
| `id` | UUID | Required. Represents the component GUID. |
| `renditionValue` | map | Map of different variations of a component, such as different languages of text. |
| `type` | string | Required. Represents the component type. The only supported value is `renditionComponent`. |

```
{
 "themeLayoutType" : "Inner",
 "viewType" : "account-management",
 "appPageId" : "df9907cb-6e68-4ca1-8bb2-51173ca5374e",
 "componentName" : "siteforce:sldsOneColLayout",
 "label" : "Account Management",
 "id" : "9ca8fa47-8e87-4915-a6f7-c2d8d37f3076",
 "type" : "view",
 "regions" : [ {
 "regionName" : "content",
 "id" : "969ada98-7d72-4e45-8a10-7db51fae247c",
 "type" : "region",
 "components" : [ {
 "componentName" : "forceCommunity:tabset",
 "componentAttributes" : {
 "tabsetConfig" : "{\"UUID\":\"4711850e-ffdc-4375-a45e-f716bcdbbb1c\",\"activeTab\":\"tab1\",
 \"useOverflowMenu\":false,\"tabs\":[{\"UUID\":\"bc8fb51f-4783-43d4-9376-60c07677a367\",\"tabName\":\"Members\",
 \"tabKey\":\"tab1\",\"locked\":false,\"allowGuestUser\":false,\"seedComponents\":[{\"fqn\":\"forceCommunity:relatedList\",
 \"attributes\":{\"parentRecordId\":\"{!CurrentUser.accountId}\",\"relatedListName\":\"Users\",\"customTitle\":\"Members\",
 \"showCustomTitle\":\"true\",\"showBreadCrumbs\":\"false\",\"showRowNumbers\":\"false\",\"showManualRefreshButton\":\"false\"}}]},
 {\"UUID\":\"f2793a99-b757-4be4-846f-dc98a13a8139\",\"tabName\":\"Branding\",\"tabKey\":\"tab2\",\"locked\":false,
 \"allowGuestUser\":false,\"seedComponents\":[{\"fqn\":\"forceCommunity:accountBrandRecord\",
 \"attributes\":{\"recordId\":\"{!CurrentUser.accountId}\"}}]}]}",
 "regions" : ""
 },
 "renderPriority" : "NEUTRAL",
 "renditionMap" : { },
 "id" : "4711850e-ffdc-4375-a45e-f716bcdbbb1c",
 "type" : "component",
 "renditions" : [ {
 "renditionValue" : {
 "LumenInstanceAttributes" : {
 "richTextValue" : "<p>new text</p>"
 }
 },
 "id" : "9d8878df-f520-4010-861c-57b930a3daab",
 "type" : "renditionComponent"
 } ]
 } ]
 } ]
}
```

## Usage

**tip:** Before you update the .json files of an Experience Builder site, we recommend making a copy of the site’s folder as a backup.

When you add a component to ExperienceBundle, you can enter any value for the `id`, because the system automatically generates a UUID for the component when deployed.

When deploying an Experience Builder site with ExperienceBundle, ensure that the SiteDotCom type isn’t included in the manifest file.

ExperienceBundle doesn’t support retrieving and deploying across different API versions. If you’re trying to upgrade ExperienceBundle metadata from an earlier API version to a later one—for example, from API version 48.0 to 49.0—take the following steps:

1. Set the API version in the package.xml manifest file to 48.0 and deploy the package.
2. Then, set the API version in package.xml to 49.0.
3. To get the latest ExperienceBundle updates, retrieve the package.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

