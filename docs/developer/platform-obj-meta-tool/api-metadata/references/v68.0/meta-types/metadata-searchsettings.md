---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a97c28c83f3dc9658baa54feb9a378ac5e272ac9a8dad4a8acf9e9a0cd34682e
title: SearchSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-searchsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-searchsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd507a6d2e3dd51c118ab8d534d04984c793065665217e991435f8c24e451d89
products:
  - Salesforce Platform
---
# SearchSettings

Represents an org's search settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for more details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SearchSettings values are stored in a single file named `Search.settings` in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 37.0.

## Fields

### documentContentSearchEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether a full-text document search is performed.

### enableAdvancedSearchInAlohaSidebar

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** Indicates whether advanced search is available in the search sidebar (`true`) or not (`false`). Available in Salesforce Classic only.

### enableEinsteinSearchAnswersGPT

- **Type:** boolean
- **Required:** No

### enableEinsteinSearchAssistantDialog

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates whether the Einstein search experience is enabled (`true`) or not (`false`).

### enableEinsteinSearchEs4kPilot

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether Einstein Search for Knowledge enhancements are enabled (`true`) or not (`false`). This feature became generally available in Winter '23. In API version 56.0 and later, the default value is `true`.

### enableEinsteinSearchNaturalLanguage

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates whether natural language search is enabled (`true`) or not (`false`).

### enableEinsteinSearchNLSFilters

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether the Natural Language Search Filters (Pilot) feature is enabled (`true`) or not (`false`).

### enableEinsteinSearchPersonalization

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether search personalization is enabled (`true`) or not (`false`). Available in Lightning Experience only.

### enableEinsteinSearchQA

- **Type:** boolean
- **Required:** No

### enablePersonalTagging

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether users are allowed to group records from various objects by a common theme (`true`) or not (`false`). Personal tags are visible to the user only. Available in Salesforce Classic only.

### enablePublicTagging

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether users are allowed to group records from various objects by a common theme (`true`) or not (`false`). Personal tags are visible to all users. Available in Salesforce Classic only.

### enableQuerySuggestionPigOn

- **Type:** boolean
- **Required:** No

### enableSalesforceGeneratedSynonyms

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether search synonyms are enabled (`true`) or not (`false`).

### enableSearchTermHistory

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether users are allowed to group records from various objects by a common theme (`true`) or not (`false`). Public tags are visible to everyone in the organization. Available in Salesforce Classic only.

### enableSetupSearch

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the search box in the Setup sidebar returns matching custom fields, custom objects, and other supported setup items when you press Enter (`true`) or not (`false`). The default is `true` in Developer, Performance, Professional, Enterprise, and Unlimited editions, and `false` in all other editions.

### enableSuggestArticlesLinksOnly

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether links are provided to knowledge articles from Cases similar to the current Case (`true`) or not (`false`).

### enableUseDefaultSearchEntity

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether to use the admin-specified default entity in sidebar search (`true`) or not (`false`). Available in Salesforce Classic only.

### optimizeSearchForCJKEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the search is optimized for the Japanese, Chinese, and Korean languages (`true`) or not (`false`). This setting affects sidebar search and the account search for **Find Duplicates** on a lead record in sidebar search and global search. Enable this option if users are searching mostly in Japanese, Chinese, or Korean, and if the text in searchable fields is mostly in those languages.

### recentlyViewedUsersForBlankLookupEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the list of records that are returned from a user autocomplete lookup and from a blank user lookup is taken from the user’s recently viewed user records (`true`). Otherwise this setting is `false` if the lookup shows a list of recently accessed user records from across your org (`false`). Only applies to User object blank lookup searches.

### searchSettingsByObject

- **Type:** [SearchSettingsByObject](#searchsettingsbyobject-type)
- **Required:** Yes
- **Description:** Required. Represents a list of search settings for each object.

### sidebarAutoCompleteEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether autocomplete is enabled for sidebar search (`true`) or not (`false`). Autocomplete is when users start typing search terms and sidebar search displays a matching list of recently viewed records.

### sidebarDropDownListEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether a dropdown list appears in the sidebar search section (`true`) or not (`false`). From this list, users can select to search within tags, within a specific object, or across all objects.

### sidebarLimitToItemsIOwnCheckboxEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the **Limit to Items I Own** checkbox appears (`true`) or not (`false`). The checkbox allows your users to include only records for which they are the record owner when entering search queries in the sidebar.

### singleSearchResultShortcutEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether a shortcut is enabled (`true`) or not (`false`). With the shortcut, users skip the search results page and go directly to the record’s detail page when their search returns only a single item. This setting doesn't apply to tags, case comments (in advanced search), and global search.

### spellCorrectKnowledgeSearchEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether spell check is enabled for Knowledge search (`true`) or not (`false`).

## ObjectSearchSetting Type

A list of search settings for each object.

### Fields

#### enhancedLookupEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether enhanced lookups is enabled for the object (`true`) or not (`false`).

#### lookupAutoCompleteEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether autocomplete is enabled for lookup search (`true`) or not (`false`). Autocomplete is when users edit the lookup field inline by choosing an autosuggestion.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The entity name of the object being configured.

#### resultsPerPageCount

- **Type:** int
- **Required:** Yes
- **Description:** Required. The number of search results per page.

## SearchSettingsByObject Type

### Fields

#### searchSettingsByObject

- **Type:** [ObjectSearchSetting[]](#objectsearchsetting-type)
- **Required:** No
- **Description:** Contains a list of search settings for each object.

## Declarative Metadata Sample Definition

The following is an example of the `Search.settings` file.

```
<?xml version="1.0" encoding="UTF-8"?>
    <SearchSettings xmlns="http://soap.sforce.com/2006/04/metadata">
        <enableSetupSearch>false</enableSetupSearch>
        <enableAdvancedSearchInAlohaSidebar>false</enableAdvancedSearchInAlohaSidebar>
        <enableQuerySuggestionPigOn>false</enableQuerySuggestionPigOn>
        <enableSalesforceGeneratedSynonyms>false</enableSalesforceGeneratedSynonyms>
        <enableSearchTermHistory>false</enableSearchTermHistory>
        <enablePublicTagging>false</enablePublicTagging>
        <enablePersonalTagging>false</enablePersonalTagging>
        <enableSuggestArticlesLinksOnly>false</enableSuggestArticlesLinksOnly>
        <enableUseDefaultSearchEntity>false</enableUseDefaultSearchEntity>
            <documentContentSearchEnabled>true</documentContentSearchEnabled>
            <optimizeSearchForCJKEnabled>true</optimizeSearchForCJKEnabled>
            <recentlyViewedUsersForBlankLookupEnabled>true</recentlyViewedUsersForBlankLookupEnabled>
            <searchSettingsByObject>
            <searchSettingsByObject>
                <enhancedLookupEnabled>false</enhancedLookupEnabled>
                <lookupAutoCompleteEnabled>false</lookupAutoCompleteEnabled>
                <name>Account</name>
                <resultsPerPageCount>25</resultsPerPageCount>
            </searchSettingsByObject>
            <searchSettingsByObject>
                <enhancedLookupEnabled>false</enhancedLookupEnabled>
                <lookupAutoCompleteEnabled>false</lookupAutoCompleteEnabled>
                <name>Activity</name>
                <resultsPerPageCount>25</resultsPerPageCount>
            </searchSettingsByObject>
            <searchSettingsByObject>
                <enhancedLookupEnabled>false</enhancedLookupEnabled>
                <lookupAutoCompleteEnabled>false</lookupAutoCompleteEnabled>
                <name>Asset</name>
                <resultsPerPageCount>25</resultsPerPageCount>
            </searchSettingsByObject>
            </searchSettingsByObject>
            <sidebarAutoCompleteEnabled>true</sidebarAutoCompleteEnabled>
            <sidebarDropDownListEnabled>true</sidebarDropDownListEnabled>
            <sidebarLimitToItemsIOwnCheckboxEnabled>true</sidebarLimitToItemsIOwnCheckboxEnabled>
            <singleSearchResultShortcutEnabled>true</singleSearchResultShortcutEnabled>
            <spellCorrectKnowledgeSearchEnabled>true</spellCorrectKnowledgeSearchEnabled>
        <enableEinsteinSearchPersonalization>true</enableEinsteinSearchPersonalization>
    </SearchSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the Search settings metadata for an organization.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>Search</members>
 <name>Settings</name>
 </types>
 <version>37.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

