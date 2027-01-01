---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e029866df360e21d2f8bd5af9d4967108eb8e83d88967de3b0c21d80b5b5162d
title: Dynamic Mappings for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_dynamic_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_dynamic_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d87bf2454b1bcc506281176041dfddbee98a867a1bfa53dfb461c7d3be994f2b
description: Configure dynamic mapping rules that use a pattern to identify a URL from your legacy site and automatically redirect it to a B2C Commerce URL. It isn't possible to use mapping rules to redirect an existing or obsolete B2C Commerce URL to a different B2C Commerce URL, nor is it possible to create redirects for static resources like images.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Dynamic Mappings for B2C Commerce

Configure dynamic mapping rules that use a pattern to identify a URL from your legacy site and automatically redirect it to a B2C Commerce URL. It isn't possible to use mapping rules to redirect an existing or obsolete B2C Commerce URL to a different B2C Commerce URL, nor is it possible to create redirects for static resources like images.

Mapping rules are used for large numbers of similar URLs that require redirecting. For example, for all URLs in a specific category. To redirect one specific URL, it's more common to use static mappings. For information on when to use aliases, mapping rules, and static mappings, see [URL Redirects](https://help.salesforce.com/s/articleView?id=cc.b2c_url_redirects.htm&release=264.0.0&type=5 "During the initial transition between an existing site and a new B2C Commerce store, consider creating 301 redirects from the old site to the new site. Over time, create redirects from one page or URL to another."). The file size of the configuration in Business Manager is limited to 2 MB. If you exceed the limit, use the site import and export functionality to update the dynamic mappings.

## Before You Begin

Before you create mapping rules, define a host alias. Add the appropriate list of domain names for the site in the SEO > Aliases module. To let users get to the storefront without typing in the full B2C Commerce URL, add the simple site URL to the alias list (for example, "www.store.com").

See [Hostname Aliase](https://help.salesforce.com/s/articleView?id=cc.b2c_hostname_aliases.htm&release=264.0.0&type=5 "A hostname alias defines alternative names for an existing website URL. You must set up and register the DNS and domain names to use hostnames aliases in a B2C store. A hostname alias can map a human-readable hostname onto a more technical hostname. A hostname alias can also redirect one external, human-readable domain to another, such as www.mystore.com to www.yourstore.com.").

See [Assigning a Hostname Alias](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_hostname_alias.htm&release=264.0.0&type=5 "A hostname alias is required to create short, meaningful URLs for external search engines to index. Assign at least one hostname alias that is the current hostname on which the B2C Commerce instance is running.").

Edit mapping rules on Staging, Development, or Sandbox instances and replicate them to Production instances.

## Create mapping rules for top products and Categories

Mapping rules are created to preserve SEO rankings accumulated by your old site on your old platform and your new site on B2C Commerce. Salesforce recommends that you google your top-selling categories and products and use the links that appear on the first page of each search as the list of links that you want to redirect. When you have the list of links, identify any patterns you can use to apply rules to. For example, if there are many links in the same category or subcategory, you can use a mapping rule to redirect any product in those categories from the old site to the new site.

Don't use mapping rules instead of hostname-only URLs. Avoid generating intra-site links back to the home page via a B2C Commerce pipeline in those cases where a more simple _hostname-only_ URL can be used instead.

The following standard rule is added in every case:

```
/?** p,,,Default-Start,,{_querystring}
```

This forwards host-only plus parameter requests to the Default-Start pipeline and preserves the original URL parameters. Override or extend this rule with custom rules.

See [Creating Home Page Links](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_home_page_links.htm&release=264.0.0&type=5 "If your host is listed as an alias, and only one locale is used for the site, you can create links to the home page that are search-friendly because they don't require additional information to determine the locale. In this case, you can use a hostname-only URL instead of generating links to the homepage via a B2C Commerce pipeline. If you have a multi-locale site, ignore the rest of this topic.").

## Mapping Rule Syntax

Each mapping rule is made up of a URL pattern and a B2C Commerce URL template, separated by a white space. The URL pattern identifies the incoming URL and the URL template generates the B2C Commerce URL for the redirect. You can also add specific options between the pattern and template.

![pattern, options, and template sections of URL.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_search_engine_optimization_slide_2.gif)

Any part of the incoming URL matched by a wildcard (`*,**`) can be referenced by its position in the URL, using a numbered parameter in the template (`{0}`). Wildcards match any text between forward slashes in the URL that isn't a query string.

For example, you want to redirect any products in the jewelry category of your old site to your new site, using the same product ID and category name as you used to have.

Incoming URL Example:

```
http://www.oldsite.com/catalog/product/index.asp?ID=576416&Cat=Jewelry.html
```

B2C Commerce URL Example:

```
http:///www.mystore.com/pendant/576416,default,pd.html?cgid=Jewelry
```

## Patterns for Incoming URLs

The incoming URL pattern contains some or all of the URL, with wildcards used to replace portions of the URL. The pattern can be either an absolute pattern including a protocol and host name or a relative pattern without a host name, starting with '/'.

## Wildcards

To dynamically represent many URLs, use wildcards to parse out variables from the original legacy URL. The wildcards are:

 
| Wildcard | Meaning |
| --- | --- |
| `*` | Match any characters up until any forward slashes `"/"`; query strings and parameters are not matched. |
| `**` | Match any characters inclusive of forward slashes `"/"`; query string and parameters are not matched. If \*\* is used as a catch all, it takes precedence over specific mappings. |

Patterns can match both http and https protocols if the host name alias file is set up correctly.

Pattern Examples:

```
/**/images/**
 http://www.mystore.com/**/*.jpg    
/news/articles/**.html
 /catalog/special/*.*.*.html
```

## URL Encoding

If a URL is passed as a parameter in a mapping rule, it's processed so that it retains the original URL encoding. For example, if the original URL includes a plus (+) or dash (-) as a replacement space, the character is retained and not encoded as text (%2B or %2D).

## Options

Specify several options that control how patterns are matched or pattern parameters are encoded.

 
| Option | Description |
| --- | --- |
| i (lowercase i) | allows upper, lower, or mixed case matches |
| I (capital I) | converts the incoming parameters to lowercase before substituting into the URL template |
| ie | specifies an encoding to use other than UTF-8. |

## B2C Commerce URL Templates

The B2C Commerce URL templates represent B2C Commerce URLs.

The URL generation consists either of a definition for a static URL or a dynamic pipeline URL.

A static URL has the format:

```
 s,[<protocol>],[<host>],[<unit>],[<locale>],<path> 
```

A pipeline URL has the format:

```
 p,[<protocol>],[<host>],<pipeline>[,<locale>][,<parameter name>,<parameter value>]*
```

If `<parameter name>` or `<parameter value>` contains white spaces, enclose them in double quotes (" "). Don't use single quotes(' ').

The parameter set for dynamic pipeline calls is:

```
 <legacy URL> [i] p,[<protocol>],[<host>],<pipeline>[,<locale>][,<parameter name>,<parameter value>]*
```

The following variables can be used in the path or as parameter values:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d222825e355">Variable</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d222825e358">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d222825e355 ">
              <code>{0}, {1}, ...</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d222825e358 ">The positional values from the pattern. A positional value
              is a string matched by a wildcard described by the position of the wildcard
              in the pattern. See the following section on using parts of incoming URLS in
              redirects to B2C Commerce URLs. You can also use extracted URL segments to
              determine the locale.</td>

          </tr>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d222825e355 ">
              <code>{_url}</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d222825e358 ">The whole original URL.</td>

          </tr>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d222825e355 ">
              <code>{_path}</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d222825e358 ">The path part of the original URL.</td>

          </tr>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d222825e355 ">
              <code>{_host}</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d222825e358 ">The host names used.</td>

          </tr>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d222825e355 ">
              <code>{_querystring}</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d222825e358 ">The query string of the original URL.</td>

          </tr>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d222825e355 ">
              <code>{&lt;name&gt;}</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d222825e358 ">
              <p>Parameter from the original URL. </p>
              <p>The <code>{&lt;name&gt;}</code> value is any parameter existing in
                the wildcard match; that is any <code>[name]=[value]</code> pattern.
                For example:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="b2c_dynamic_mappings__codeblock_f5m_2mh_hwb"><a name="b2c_dynamic_mappings__codeblock_f5m_2mh_hwb"><!-- --></a><code>/product.asp?ProductID=12345 (legacy URL for mapping rule/product.asp?**)
{ProductID}</code></pre>
              <p>Mix placeholders (for example, {0}) with literals. For example:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="b2c_dynamic_mappings__codeblock_g5m_2mh_hwb"><a name="b2c_dynamic_mappings__codeblock_g5m_2mh_hwb"><!-- --></a><code>
                              <code>literal1_{0}_literal2</code>
                           </code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Example 1: Using Parts of Incoming URLs in Redirects to B2C Commerce URLs

Use wildcards in your mapping rule patterns to match portions of incoming URLs and then use positional values in your template to transfer those values to the B2C Commerce URL you are redirecting to. The positional values are the matched wildcard strings from the valid URL mapping, in the order they are found. To manage space strings, surround them with single quotes.

For example, with the following mapping rule:

`/**/images/** s,,,,,/{0}/{1}`

The table shows how positional values work for a specific incoming URL with the mapping rule.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Pattern</td><td class="slds-cell-wrap" style="vertical-align:top;">//<var>**</var>/images/<var>**</var></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Incoming URL</td><td class="slds-cell-wrap" style="vertical-align:top;">http://www.oldshop.com/<var>path</var>/<var>to</var>/images/<var>even</var>/<var>more</var>/<var>paths</var></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Template</td><td class="slds-cell-wrap" style="vertical-align:top;">s,,,,,/<var>{0}</var>/<var>{1}</var></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">B2C Commerce URL</td><td class="slds-cell-wrap" style="vertical-align:top;">http://www.newshop.com/<var>path</var>/<var>to</var>/<var>even</var>/<var>more</var>/<var>paths</var></td></tr></tbody></table>

URLs that are found by the pattern:

`http://www.shop.com/path/to/images/even/more/paths     {0} : path/to      {1} : even/more/paths http://www.yourshop.com//images/     {0} :     {1} :      (both positional values are blank!)`

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222825e589">URLs that are not found</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222825e592">Reason</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="URLs that are not found" class="slds-cell-wrap" style="vertical-align:top;" headers="d222825e589 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="b2c_dynamic_mappings__codeblock_j5y_2mh_hwb"><a name="b2c_dynamic_mappings__codeblock_j5y_2mh_hwb"><!-- --></a><code>http://www.yourshop.com/images/even/more/paths</code></pre>
            </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d222825e592 ">URL doesn't contain the extra slash before images</td>

          </tr>
          <tr class="">
            <td data-label="URLs that are not found" class="slds-cell-wrap" style="vertical-align:top;" headers="d222825e589 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="b2c_dynamic_mappings__codeblock_k5y_2mh_hwb"><a name="b2c_dynamic_mappings__codeblock_k5y_2mh_hwb"><!-- --></a><code>http://www.yourshop.com/path/to/images </code></pre>
            </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d222825e592 ">URL doesn't contain the extra slash after images</td>

          </tr>
        </tbody>
      </table>

## Example 2: Product Redirect with Positional Value from Incoming URL

`/**/products/*.gif p,,,Product-Show,,pid,{1}`

URLs that are found:

`http://www.yourshop.com/path/to/products/123456.gif     {0} : path/to     {1} : 123456`

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222825e650">URLs that are not found</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222825e653">Reason</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="URLs that are not found" class="slds-cell-wrap" style="vertical-align:top;" headers="d222825e650 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="b2c_dynamic_mappings__codeblock_wjb_h3x_hwb"><a name="b2c_dynamic_mappings__codeblock_wjb_h3x_hwb"><!-- --></a><code>http://www.yourshop.com/path/to/products/images/123456.gif</code></pre>
            </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d222825e653 ">URL has an extra forward slash after products</td>

          </tr>
        </tbody>
      </table>

## Example 3: Product Redirect with Parameter from Incoming URL Query String

`/**/product.asp?** p,,,Product-Show,,pid,{ProductID}`

URLs that are found:

`http://www.yourshop.com/path/to/product.asp?ProductID=123456     {0} : path/to     {1} : ProductID=123456     {ProductID} : 123456 http://www.yourshop.com///product.asp?SKU=123456     {0} : /     {1} : SKU=123456     {ProductID} : (ProductID is blank : there is no parameter named ProductID!)`

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222825e703">URLs that are not found</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222825e706">Reason</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="URLs that are not found" class="slds-cell-wrap" style="vertical-align:top;" headers="d222825e703 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="b2c_dynamic_mappings__codeblock_akb_h3x_hwb"><a name="b2c_dynamic_mappings__codeblock_akb_h3x_hwb"><!-- --></a><code>http://www.yourshop.com/products.asp?ProductID=123456 </code></pre>
            </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d222825e706 ">URL is missing the forward slash before products.asp</td>

          </tr>
        </tbody>
      </table>

## Example 4: Source Code Redirects from an Affiliate Site

This rule identifies any incoming URLs that contain `affiliate` immediately after the hostname. It redirects to a B2C Commerce URL that uses the string that matches the first wildcard as a source code.

`/affiliate/* p,,,SourceCodeRedirect-Start,,src,{0}` 

URL pattern: `/affiliate/*`

Incoming URL example: `https://documentation.commercecloud.com/affiliate/DOC2114/Mapping+rules`

B2C Commerce URL template: `p,,,SourceCodeRedirect-Start,,src,{0}`

## Example 5: source code redirects from an Email

This rule identifies any incoming URLs that contain a source code immediately after the hostname. It redirects to a B2C Commerce URL that uses the first position match as a source code.

`/VIP/email/* p,,,SourceCodeRedirect-Start,,src,{0}`

URL pattern: `/VIP/email/*`

B2C Commerce URL template: `p,,,SourceCodeRedirect-Start,,src,{0}`

## Example 6: extract the locale from the source URL

This dynamic mapping rule shows how to extract elements from the request URL, such as the locale:

`/*/product/* p,http,,Product-Show,{0},pid,{1}`

URL pattern: `/*/product/*`

Incoming URL example: `www.hostname.com/en/product/productID`

Redirects to: `http://www.hostname.com/on/commercecloud.store/Sites-SiteID-Site/en/Product-Show?pid=productID`

## Example 7: Create a Rule for a URL with Spaces

This dynamic mapping rule shows how to create mappings for brand or product names with white spaces, without using wildcards. Managing white space via quotes rather than wildcards performs leads to better overall performance.

## Example 7a: Create a Rule to Redirect a Product That Has White Space in the Product Name

URL pattern: `"/*/Product Name/*" p,,,Product-Show,{0},pid,{1}`

Incoming URL example: `www.mysite.com/en/Product Name/MyProductID`

Redirects to: `http://www.mysite.com/Sites-MySiteID-Site/en/Product-Show?pid=MyProductID`

## Example 7b: Create a Rule to Redirect a Product That Has White Space in the Brand Name

URL pattern: `"/*/mapping with whitespaces" p,,,Search-Show,{0},prefn1,brand,prefv1,"Brand Name"`

Incoming URL example: `www.mysite.com/en/mapping with whitespaces`

Redirects to: `http://www.mysite.com/Sites-MySiteID-Site/en/Search-Show?prefn1=brand&prefv1=Brand%20Name`