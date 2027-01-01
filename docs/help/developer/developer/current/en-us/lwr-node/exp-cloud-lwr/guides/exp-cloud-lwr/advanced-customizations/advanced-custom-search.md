---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 249809eef5fcd82283a1a9f2423d77f2d6b257e32c54c453bc58ec90ca6faddf
title: Use Apex and SOQL for Search
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/advanced-customizations/advanced-custom-search.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/advanced-custom-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7867993ed6977d0a0be0a73c2bb70abe7232f74627bae70ee32a59e9bf12797b
products:
  - Experiences
---

# Use Apex and SOQL for Search

Create a theme layout search component that sends the user to a search results page.

**tip:** See examples for custom search in `codeSamples/customSearch/force-app/main/default/` in the [code sample files](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/intro/intro-resources.md#code-sample-files).

1.  Create a standard page for Search in the site, which functions as the search results landing page.

    ![Search standard page](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_searchpage.png)

2.  Drag the **Simple Theme Header** component onto the theme header region. The Simple Theme Header component serves as the header for the page and contains some utilities, such as the Search Bar component.

    When a user types a term and clicks Enter, the Search Bar component uses the `lightning-navigation` API to navigate to the Search page in the site. See [lightning-navigation](https://developer.salesforce.com/docs/component-library/bundle/lightning-navigation/documentation) in the Lightning Web Components Reference.

3.  Drag the **Search Results** component into the content region of the Search page. The Search Results component grabs the search URL parameter by using the `{!Route.term}` expression language reference.

    The Search Results component then sends the search term and object API name as parameters in an Apex method request for the search results data, which it uses to populate the UI.

4.  The `GlobalSearchController.cls` is the Apex controller that takes the search term and performs a SOQL search for records with a Name containing the search string.

**tip:** Make sure that you configure the Apex class with permissions for any user you want to be able to use the search results. See [How Does Apex Class Security Work](https://help.salesforce.com/articleView?id=code_package_security.htm&type=5) in Salesforce Help.

