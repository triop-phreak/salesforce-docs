---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c533ca00f1aac7f09fc9137e4a9da2b77a43e83cce5647184731a954a0492471
title: Merchandise the No Results Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/search-and-navigation/b2c-merchandising-the-no-results-page.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-merchandising-the-no-results-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ef59c2210cac93d42396dbd9ca881ab01b4e4c00cf4ea05d59f2d13b9dd3181
products:
  - B2C Commerce
---
# Merchandise the No Results Page

Add custom selected content to the No Results page.

The following example describes how to merchandise the no results page by changing an existing SiteGenesis content that already appears on the no results page. In addition to what is described here, add links to other catalogs or seasonally appropriate products, and embed graphic files within a content asset.

1.  In UX Studio, open the nohits.isml templates in the SiteGenesis Storefront Core cartridge.

2.  Locate lines 27–32 in the text. This is where SiteGenesis shows the search results page.

    ```html
    <p> ${Resource.msg('nohits.didyoumean','search',null)}
    <a class="no-hits-search-term-suggest"
    title="${pdict.ProductSearchResult.suggestedSearchPhrase}"
    href="Search-Show?q=<isprint value="${pdict.ProductSearchResult.suggestedSearchPhrase}"/>">
    <isprint value="${pdict.ProductSearchResult.suggestedSearchPhrase}"/> </a> ? </p>
    ```

3.  Locate line 50–52. This is where SiteGenesis shows the noresults-help content asset.

    ```html
    <div class="no-hits-help">
      <iscontentasset aid="noresults-help" />
    </div>
    ```

4.  Select **_site_** > **Merchant Tools** > **Content** > **Content Assets** for the SiteGenesis site.

5.  Open the `noresults-help` content asset.

6.  Modify this file as follows:

    1.  Change:

        ```html
        <p>Try your search again using these tips:</p>
        <ul class="grayarrow">
          <li>Double check the spelling. Try varying the spelling.</li>
          <li>Limit the search to one or two words.</li>
          <li>
            Be less specific in your wording. Sometimes a more general term will lead you to the
            similar products.
          </li>
        </ul>
        ```

    2.  To:

        ```html
        <p>Don't give up now, you're almost there. Try again using these tips:</p>
        <ul class="bluearrow">
          <li>Double check your spelling. Try changing a few letters.</li>
          <li>Try one word at a time.</li>
          <li>Be more vague. Maybe a more general term will help you find what you want.</li>
        </ul>
        ```

7.  Open the storefront site for the SiteGenesis application and search for `GADZUK`.

    The no results page contains the new text.
