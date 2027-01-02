---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb0d7022cb9559f5230f8d4b5e2bdd1c1e0318b0f00587c6f82fa5148ccd7f9d
title: CSS Overrides Migration for Trending Articles by Topic Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-trending-articles-by-topic-css.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-trending-articles-by-topic-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 578c8560d528f14d3971c9a40b68091bc405bff93a668986054361d41950035b
products:
  - Experiences
---



# CSS Overrides Migration for Trending Articles by Topic Component

If you plan to continue using custom CSS overrides, migrate them forward after you update the template.


This topic identifies selector changes.

**note:** -   Use custom CSS sparingly since template updates don’t always support customizations.
-   Custom CSS is now shared across all your site pages. If you used custom CSS for Login pages, copy it and close the CSS editor. Then navigate to a non-Login page, reopen the editor, and add the custom CSS.


## Full Trending Articles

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
      <code>.selfServiceTopicTrendingArticles</code>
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
      <code>.comm-topic-trending-articles</code>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

## Component Title

|Previous Selector|New Selector|
|-----------------|------------|
|`.selfServiceTopicTrendingArticles h2` `.selfServiceTopicTrendingArticles .base-items-header`|`.comm-topic-trending-articles h2`|

## Article List

|Previous Selector|New Selector|
|-----------------|------------|
|`.selfServiceTopicTrendingArticles ul` `.selfServiceTopicTrendingArticles .base-items`|`.comm-topic-trending-articles ul`|

## Article List Items

|Previous Selector|New Selector|
|-----------------|------------|
|`.selfServiceTopicTrendingArticles .base-simple-item`|`.comm-topic-trending-articles li`|
|`.selfServiceTopicTrendingArticles .base-simple-item`   `.comm-topic-trending-articles li`|`.comm-topic-trending-articles .comm-topic-trending-articles__item`|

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
      <code>.selfServiceTopicTrendingArticles .item-title-link</code>
      <p>
        <code>.selfServiceTopicTrendingArticles a</code>
      </p>
    </td>
    <td>
      <code>.comm-topic-trending-articles li a</code>
    </td>
  </tr>
  <tr>
    <td>
      <p>
        <code>.selfServiceTopicTrendingArticles .item-title-link</code>
      </p>
      <p>
        <code>.selfServiceTopicTrendingArticles a</code>
      </p>
      <p>
        <code>.comm-topic-trending-articles li a</code>
      </p>
    </td>
    <td>
      <p>
        <code>.comm-topic-trending-articles .comm-topic-trending-articles__item a</code>
      </p>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>


