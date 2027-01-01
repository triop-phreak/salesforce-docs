---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96900f7f5ea94423ceedfc3ddc6a0b5beed4e4fcf853601ab146c31a937f2bde
title: Meta Tag Rules for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_meta_tag_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_meta_tag_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b35b82fa67a5fb296aea5247b1079c83290985ade6f37b4208f8523b510d3af6
description: Page meta tags are used in HTML documents to provide structured data about a web page. Depending on your requirements and integrations, manage your content to provide meaningful data for those tags. B2C Commerce provides a rule-based solution that enables you to generate and manage the corresponding content for your storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Meta Tag Rules for B2C Commerce

Page meta tags are used in HTML documents to provide structured data about a web page. Depending on your requirements and integrations, manage your content to provide meaningful data for those tags. B2C Commerce provides a rule-based solution that enables you to generate and manage the corresponding content for your storefront.

Using Business Manager, you can:

- Define meta tags for product and content detail and list pages. A list page uses a search model where the method is located.
- Define general rules for creating meta information. Though meta descriptions no longer impact website rankings, they serve as snippets for users, and can influence the click through rate and traffic when customers click the links.

You generate and manage meta tag content for product and content detail and list pages with rules (created using B2C Commerce Script API) that are managed in the Page Meta Tag Rules page.

- HomePage: manage rules for the site’s home page.
- Product Listing Page: manage rules for category or product listing pages (PLP) and product detail pages (PDP).
- Product Detail Page: manage rules for product detail pages (PDP).
- Content Listing Page: manage rules for content folder or content listing pages (CLP) and content detail pages (CDP).
- Content Detail Page: manage rules for content detail pages (CDP) and Page Designer pages.

Some Page Designer pages function as Product List pages or as Product Detail pages. A Product List page uses the Product Listing Page rule for the category it displays. A Product Detail page uses the Product Detail Page rule for the product it displays. All other Page Designer pages use the Content Detail Page rule.

## Rule Inheritance

Page meta tag rule lookup follows an inheritance scheme that minimizes rule configurations. Rules on your root category (folder) are visible within all child categories (folder) and assigned products (content). Rules inherit within the current locale context first, before the locale fallback, as defined in language settings.

The lookup rules apply as follows:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208407e82">Page type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208407e85">Fallback</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Page type" class="slds-cell-wrap" style="vertical-align:top;" headers="d208407e82 ">Product detail page (PDP)</td>

            <td data-label="Fallback" class="slds-cell-wrap" style="vertical-align:top;" headers="d208407e85 ">
              <ul>
                <li>Current product</li>

                <li>Variation groups</li>

                <li>Main</li>

                <li>Primary category assigned to the site for which the request is
                  processed</li>

                <li>Parent categories, up to root</li>

                <li>Locale Fallback and start at current product in new locale</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Page type" class="slds-cell-wrap" style="vertical-align:top;" headers="d208407e82 ">Content detail page (CDP)</td>

            <td data-label="Fallback" class="slds-cell-wrap" style="vertical-align:top;" headers="d208407e85 ">
              <ul>
                <li>Current content</li>

                <li>Primary folder</li>

                <li>Parent folders, up to root</li>

                <li>Locale fallback and start at current content in new locale</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Page type" class="slds-cell-wrap" style="vertical-align:top;" headers="d208407e82 ">Product list page (PLP)</td>

            <td data-label="Fallback" class="slds-cell-wrap" style="vertical-align:top;" headers="d208407e85 ">
              <ul>
                <li>Current category</li>

                <li>Parent categories, up to root</li>

                <li>Locale fallback and start at current category in new locale</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Page type" class="slds-cell-wrap" style="vertical-align:top;" headers="d208407e82 ">Content list page (CLP)</td>

            <td data-label="Fallback" class="slds-cell-wrap" style="vertical-align:top;" headers="d208407e85 ">
              <ul>
                <li>Current folder</li>

                <li>Parent folders, up to root</li>

                <li>Locale fallback and start at current folder in new locale</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Script API

In addition to creating your rules following the [meta tag rule syntax](https://help.salesforce.com/s/articleView?id=cc.b2c_meta_tag_rule_syntax.htm&release=264.0.0&type=5 "The rule syntax supports the following different operations that are optimized for page meta tag content generation. Also, script operators are not valid for each scope."), you can also use [APIs](https://help.salesforce.com/s/articleView?id=cc.b2c_meta_tag_rules_site_integration.htm&release=264.0.0&type=5 "Use these APIs to obtain page meta tags that generate based on rules.") to obtain page meta tags that generate based on rules.

## Import and Export

Import and export your definitions via [Creating Page Meta Tag Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_page_meta_tag_rules.htm&release=264.0.0&type=5 "Using static and dynamic elements, define meta tags with a rule-based approach to create unique meta tag content and increase the SEO value across pages, products, and URLs.").

## Best Practices

When creating meta tag rules, consider following these recommendations:

The $ character is a reserved character. To use a page meta tag rule with a SearchPhrase() that includes the $ character, precede it with the backslash escape character (\\$). In storefront custom code, the entered phrase in the storefront search box can be inspected and prefixed with the backslash escape character (\\) if the entered string begins with the $ character.

Page Title and Meta Titles

- Every URL is supposed to have a page title.
- Every URL is supposed to have a unique page title.
- Include the primary keywords of the page in the page title.
- Don’t exceed 70–71 characters in the page title.
- Optimize the page title for the user.

Meta Descriptions

- Optimize meta descriptions for the user with AIDA principle (Attention, Interest, Desire, Action).
- Don’t exceed 156 characters for the meta description.

**See Also**

- [https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Page\_Meta\_Tag\_Rules\_External\_FAQ.pdf](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Page_Meta_Tag_Rules_External_FAQ.pdf)