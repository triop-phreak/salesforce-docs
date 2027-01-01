---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 193262120c1c49be63832990f13f1b68343b7f073c8c4d3f16ef752608117931
title: SEO Page Properties in Experience Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_seo_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_seo_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf53b95e3607138224aa472f8c4a2bf5bc824ec5bc69e515be5d2bbdbd1087c3
description: Set the title, description, and head properties for your Experience Builder site pages to improve search results.
products:
  - Experiences
release: "264"
---
# SEO Page Properties in Experience Builder

Set the title, description, and head properties for your Experience Builder site pages to improve search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;release=264.0.0&amp;type=5">LWR and Aura sites</a></td></tr></tbody></table>

To view a page’s properties, in Experience Builder, open the Pages menu and click **![Open Page Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_page_properties_ellipsis.png)** | **Page Settings**.

![SEO Page Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/seo_noindex.png)

Title

The title of the page. Shown in search engine results, the browser’s tab or window title, and bookmarks.

For data-based pages such as record and content pages, the title is set dynamically.

Description

The description of the page. Shown in search engine results to help users decide if it’s the page that they’re searching for.

For data-based pages such as record and content pages, the description is set dynamically.

If a page’s `description` value is empty, search engines populate the description from the first text they find.

![Example of the link title and description for Salesforce](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_seo.png)

Head Tags

Edit Head Tags lets you enter specific `head` tags for the page to assist search engine optimization.

For data-based pages, such as record and content pages, you can enter expressions to access values from the record associated with the page. Associated values can include things like name, title, and value of specific fields.

To prevent search engines from indexing a page, add the `noindex` tag.

```
<meta name="robots" content="noindex">
```

You can specify local `head` tags for individual site pages, for example to [indicate a non-canonical page](https://help.salesforce.com/s/articleView?id=experience.networks_seo_faq.htm&release=264.0.0&type=5 "Answers to common questions about using SEO in your Experience Builder site."). And you can augment any global tags that are in your `head` markup.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip Alternatively, you can take a rules-based approach to controlling the visibility of specific areas of your site to search engines by creating a custom robots.txt file.

For security purposes, we restrict the tags, attributes, and values allowed in the `head` tags on your pages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:37.453183520599254%">
              <col style="width:62.546816479400746%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41048e183">Allowed Tags</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41048e186">Allowed Attributes</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Allowed Tags" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e183 ">&lt;link&gt;</td>

                <td data-label="Allowed Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e186 ">
                  <p><code>as</code>, <code>charset</code>, <code>crossorigin</code>, <code>disabled</code>, <code>href</code>,
                    <code>hreflang</code>, <code>id</code>,
                    <code>import</code>, <code>integrity</code>, <code>media</code>, <code>rel</code>, <code>relList</code>, <code>rev</code>, <code>sheet</code>, <code>sizes</code>, <code>target</code>, <code>title</code>, <code>type</code>
                  </p>
                  <p style="margin-bottom:0;"> For
                    <code>rel</code>, the allowed values are alternate,
                    apple-touch-icon, apple-touch-icon-precomposed, apple-touch-startup-image, author,
                    bookmark, canonical, external, help, icon, license, manifest, mask-icon, next, nofollow,
                    noopener, noreferrer, pingback, prefetch, preload, prev, search, shortcut icon,
                    stylesheet, and tag.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Allowed Tags" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e183 ">&lt;meta&gt;</td>

                <td data-label="Allowed Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e186 ">
                  <p><code>charset</code>, <code>content</code>, <code>http-equiv</code>, <code>name</code>, <code>property</code>,
                    <code>scheme</code>
                  </p>
                  <p> For <code>http-equiv</code>, the allowed values are
                    cleartype, content-type, content-language, and default-style.</p>
                  <p style="margin-bottom:0;">You can use the
                    attribute <code>http-equiv="X-UA-Compatible"</code> only in
                    combination with <code>content="IE=Edge"</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Allowed Tags" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e183 ">&lt;script&gt;</td>

                <td data-label="Allowed Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e186 ">
                  <p>
                    <code>type</code>
                  </p>
                  <p style="margin-bottom:0;">For <code>type</code>, the allowed value is application/ld+json.</p>
                </td>

              </tr>
            </tbody>
          </table>

## Dynamic SEO Page Properties

Record and CMS Content pages can contain dynamic data, such as from a database or ever-changing inventory. To make these pages discoverable, provide the title and identify which object it comes from. Use expressions to dynamically update the page title, description, and meta tags based on the changing content. The expressions differ depending on the page type. For Record pages, the Expression Language (EL) starts with {!Record.}. For Content pages, the EL starts with {!Content}. Null field values are returned as empty strings. Output appears in the appropriate language, if available.

Some object pages with dynamic data don’t affect SEO and aren’t indexed, such as Messages. So those page properties don’t include fields for title or description.

Most standard fields are accessible to a guest user by default. To ensure access, confirm that Public Access is enabled in the Experience Builder settings so that the Guest User profile has access to the fields displayed. Custom fields are enabled for the Guest User profile through field-level security (FLS) settings before they can be used in expressions. If a profile or FLS restricts any queried field, the entire record doesn't load and your expressions don't render on the page.

You can use these expressions only in the SEO section of the Experience Builder Pages Properties tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Notice that the Object and Title expressions look a little different than usual? Use them as they appear, they work fine. They’re unique for this area of Salesforce.

To implement dynamic properties for the PageType `Record`:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:19.083969465648853%">
          <col style="width:80.91603053435115%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41048e367">Expression</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41048e370">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e367 ">{!Record._Object}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e370 ">Returns the display name of the object.</td>

          </tr>
          <tr class="">
            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e367 ">{!Record._Title}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e370 ">Returns the title of the record as defined in the name field. Keep in mind that the
              name field can have a different label than Name.</td>

          </tr>
          <tr class="">
            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e367 ">{!Record.<var>FieldName</var>}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e370 ">
              <p>The value of the specified field for the record. The field name is case-sensitive and
                includes <code>__c</code> for custom fields.</p>
              <p style="margin-bottom:0;">For example, show a
                record’s type and title in search results
                using<samp>{!Record.recordTypeLabel}.{!Record.title}</samp>.</p>
            </td>

          </tr>
        </tbody>
      </table>

For example, you can display the object name of a record followed by its title: `{!Record._Object}: {!Record.title}.` Or add a specific field, such as `{!Record.Description}`.

For the CMS `Content`PageType, implement dynamic properties using these expressions:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:19.083969465648853%">
          <col style="width:80.91603053435115%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41048e447">Expression</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41048e450">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e447 ">{!Content.contentTypeLabel}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e450 ">Returns the display name of the object.</td>

          </tr>
          <tr class="">
            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e447 ">{!Content.title}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e450 ">Returns the title of the content as defined in the name field. Keep in mind that the
              name field can have a different label than Name.</td>

          </tr>
          <tr class="">
            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e447 ">{!Content.<var>FieldName</var>}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41048e450 ">
              <p>The value of the specified field for the content. The field name is case-sensitive and
                includes <code>__c</code> for custom fields.</p>
              <p style="margin-bottom:0;">For example, for a blog
                post, use {!Content.Body.Title}.</p>
            </td>

          </tr>
        </tbody>
      </table>

For example, `{!Content.title}.{!Content.lastModified}` displays the Content page’s title and last modified date.

## Canonical URL Tags

To consolidate a single page that uses multiple URLs or different pages with similar content, choose a canonical URL . Improve SEO and direct search bots to the most representative page from a set of duplicate pages on your site. Without canonicalization, search engines consider all of your identical or similar URLs as unique pages, which can cause several SEO issues.

- Search engines can miss your unique content.
- Too much duplicate content can dilute content ranking.
- Ranked content doesn’t reflect the best URL.

To set up a canonical URL for a standard page, open the Experience Builder Page Properties tab. Select the SEO tab, then **Edit Head Tags**. Enter the properties as shown with your canonical URL.

```html
<link rel="canonical" href="https://mysite.com/s/canonicalURL">
```

For Record pages with dynamic data, your site adds one canonical URL for each record page. URLs use either the record ID format or, if the **Use SEO-friendly URLs on this site** setting is turned on, the SEO-Friendly format. Here's an example record ID URL: https://mysite.com/s/account/001SG000005DTSjGAO/global-media.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Question and Topic objects don’t currently support Canonical URLs.

## Structured Data

To improve your site’s visibility in search results and to increase site traffic, add structured data to page head tags. Structured data provides key page details in a standardized format that helps search engines understand the content and meaning of a web page. Search engines use structured data to display your site pages in enhanced and engaging ways in search results. For example, search results for a recipe can include a hand-selected image of the finished dish with cook time, recipe ratings, and other details. You can use structured data to define thumbnail images, carousels, knowledge boxes, and more.

To add structured data to one of your pages, add the `<script>` tag with the `application/ld+json` type attribute to the Edit Head Tags section, and then provide the page details that you want to highlight. For examples of using structured data, see the [structured data search gallery from Google](https://developers.google.com/search/docs/appearance/structured-data/search-gallery).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Experience Cloud sites allow only [JSON-LD](https://json-ld.org/) formatting for structured data. You can’t use the `<script>` tag to add JavaScript to a page’s head tags.

Here’s an example of structured data for a recipe on a Content page.

```
<script type="application/ld+json">
{
    "@context": "https://example.com/",
    "@type": "Recipe",
    "name": "{!Content.title}",
    "author": {
        "@type": "Person",
        "name": "Granny Smith"
    },
    "datePublished": "2022-05-28",
    "description": "My family has loved this apple pie recipe for generations.",
    "prepTime": "PT60M"
}
</script>
```

To include dynamic page information in your structured data, use expressions. Be sure to start expressions for Record pages with {!Record} and expressions for Content pages with {!Content}.

#### See Also

- [Page Properties and Types in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_prop.htm&release=264.0.0&type=5 "Use the Page Action menu to view and edit the properties of the pages that make up your Experience Builder site.")
- [Add Markup to the Page <head> to Customize Your Experience Builder Site](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_head.htm&release=264.0.0&type=5 "Add custom analytics, improve your SEO results, and more by adding custom markup to the page <head> in Experience Builder. For example, you can include SEO meta tags that are visible only to search engines, add a favicon, or add custom code for Adobe Analytics and Google Tag Manager.")
- [Control Public Access to Your Experience Builder Sites](https://help.salesforce.com/s/articleView?id=platform.community_builder_page_access_settings.htm&type=5&language=en_US)
- [_Salesforce CMS:_ Create a Detail Page](https://help.salesforce.com/articleView?id=cms_customcontenttype-detailpage.htm&type=5&language=en_US)