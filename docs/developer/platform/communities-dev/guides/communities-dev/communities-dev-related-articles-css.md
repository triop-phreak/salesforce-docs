---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a72a758e5bcf8400a7b57ced0f43430ff9c367ed09dd1876ffbcccf019608b93
title: CSS Overrides Migration for the Related Articles Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-related-articles-css.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-related-articles-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c08587899f807f52a1e180d8ea3f74db95c6e8b6ede12a88323828e2d43e5532
products:
  - Experiences
---



# CSS Overrides Migration for the Related Articles Component

If you plan to continue using custom CSS overrides, migrate them forward after you update the template.


This topic identifies selector changes.

**note:** -   Use custom CSS sparingly since template updates don’t always support customizations.
-   Custom CSS is now shared across all your site pages. If you used custom CSS for Login pages, copy it and close the CSS editor. Then navigate to a non-Login page, reopen the editor, and add the custom CSS.


## Full Related Articles

<sfdocstbl><table>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Previous Selector
    </th>
    <th>
      New Selector
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      <code>.selfServiceSimilarArticles</code>
      <p>
        <code>.base-items</code>
      </p>
      <p>
        <code>.uiAbstractList</code>
      </p>
      <p>
        <code>.selfServiceBaseSimpleItems</code>
      </p>
    </td>
    <td>
      <code>.comm-related-articles</code>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

## Component Title

|Previous Selector|New Selector|
|-----------------|------------|
|`.selfServiceSimilarArticles h2` `.selfServiceSimilarArticles .base-items-header`|`.comm-related-articles h2`|

## Article List

|Previous Selector|New Selector|
|-----------------|------------|
|`.selfServiceSimilarArticles ul` `.selfServiceSimilarArticles .base-items`|`.comm-related-articles ul`|

## Article List Items

|Previous Selector|New Selector|
|-----------------|------------|
|`.selfServiceSimilarArticles .base-simple-item`|`.comm-related-articles li`|
|`.selfServiceSimilarArticles .base-simple-item`   `.comm-related-articles li`|`.comm-related-articles .comm-related-articles__item`|

## Article Links

<sfdocstbl><table>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Previous Selector
    </th>
    <th>
      New Selector
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      <code>.selfServiceSimilarArticles .item-title</code>
      <p>
        <code>.selfServiceSimilarArticles .item-title-link</code>
      </p>
    </td>
    <td>
      <code>.comm-related-articles li a</code>
    </td>
  </tr>
  <tr>
    <td>
      <p>
        <code>.selfServiceSimilarArticles .item-title</code>
      </p>
      <p>
        <code>.selfServiceSimilarArticles .item-title-link</code>
      </p>
      <p>
        <code>.comm-related-articles li a</code>
      </p>
    </td>
    <td>
      <p>
        <code>.comm-related-articles .comm-related-articles__item a</code>
      </p>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

