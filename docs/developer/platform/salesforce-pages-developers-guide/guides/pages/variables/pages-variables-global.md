---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 902d6b76a8cafa8013c00f22d3c1864ab52aa07637a26c619720c51207c4cdb1
title: Global Variables
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/variables/pages-variables-global.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f2ab66f5322ff334996d674e784572a94de1d4f4ee07682313eebc70722bfa7
products:
  - Salesforce Platform
---

# Global Variables

Use global variables to reference general information about the current user and your organization on a page.

Global variables must be referenced using Visualforce expression syntax to be evaluated, for example, `{!$User.FirstName}`.

-   **[$Action](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-action.md)**  


    A global merge field type to use when referencing standard Salesforce actions, such as displaying the Accounts tab home page, creating accounts, editing accounts, and deleting accounts.

-   **[$Api](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-api.md)**  


    A global merge field type to use when referencing API URLs.

-   **[$Asset](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-asset.md)**  


    A global merge field to use when referencing images and other assets that are part of the Lightning Design System.

-   **[$Cache.Org](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-cacheorg.md)**  


    A global merge field to access an org cache from a Visualforce page. Retrieve cached values from a specified partition’s org cache in the referenced org.

-   **[$Cache.Session](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-cachesession.md)**  


    A global merge field to access an org’s session cache from a Visualforce page. Retrieve cached values from a specified partition’s session cache in the referenced org.

-   **[$Component](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-component.md)**  


    A global merge field type to use when referencing a Visualforce component.

-   **[$ComponentLabel](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-componentlabel.md)**  


    A global merge field to use when referencing the label of an `inputField` component on a Visualforce page that is associated with a message.

-   **[$CurrentPage](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-currentpage.md)**  


    A global merge field type to use when referencing the current Visualforce page or page request.

-   **[$FieldSet](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-fieldset.md)**  


    Provides access to a field set defined in your organization.

-   **[$Label](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-label.md)**  


    A global merge field type to use when referencing a custom label.

-   **[$Label.Site](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-labelsite.md)**  


    A global merge field type used to reference a standard Sites label in a Visualforce page. As with all standard labels, the label’s message displays according to the user’s language and locale. You can’t modify the message of a standard Sites label. To use a custom message, create a custom label, and then reference the label with the `$Label` global variable.

-   **[$MessageChannel](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-messagechannel.md)**  


    A global merge field type to provide access to a message channel defined in your organization.

-   **[$Network](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-network.md)**  


    A global merge field type to use when referencing Experience Cloud site details in a Visualforce email template.

-   **[$ObjectType](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-objecttype.md)**  


    A global merge field type to use when referencing standard or custom objects (such as Accounts, Cases, or Opportunities) and the values of their fields.

-   **[$Organization](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-organization.md)**  


    A global merge field type to use when referencing information about your company profile. Use organization merge fields to reference your organization’s city, fax, ID, or other details.

-   **[$Page](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-page.md)**  


    A global merge field type to use when referencing a Visualforce page.

-   **[$Permission](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-permission.md)**  


    A global merge field type to use when referencing information about the current user’s custom permission access. Use permission merge fields to reference information about the user’s current access to any of your organization’s custom permissions.

-   **[$Profile](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-profile.md)**  


    A global merge field type to use when referencing information about the current user’s profile. Use profile merge fields to reference information about the user’s profile such as license type or name.

-   **[$Resource](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-resource.md)**  


    A global merge field type to use when referencing an existing static resource by name in a Visualforce page. You can also use resource merge fields in `URLFOR` functions to reference a particular file in a static resource archive.

-   **[$SControl](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-scontrol.md)**  


    A global merge field type to use when referencing an existing custom s-control by name. This merge field type results in a URL to a page where the s-control executes.

-   **[$Setup](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-setup.md)**  


    A global merge field type to use when referencing a custom setting of type “hierarchy.”

-   **[$Site](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-site.md)**  


    A global merge field type to use when referencing information about the current Salesforce site.

-   **[$System.OriginDateTime](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-systemorigindatetime.md)**  


    A global merge field that represents the literal value of 1900-01-01 00:00:00.

-   **[$User](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-user.md)**  


    A global merge field type to use when referencing information about the current user. User merge fields can reference information about the user such as alias, title, and ID.

-   **[$User.UITheme and $User.UIThemeDisplayed](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-useruitheme.md)**  


    These global merge fields identify the Salesforce look and feel a user sees on a given Web page.

-   **[$UserRole](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-userrole.md)**  


    A global merge field type to use when referencing information about the current user’s role. Role merge fields can reference information such as role name, description, and ID.


