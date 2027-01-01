---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce0b031a0ecfdb51383cc752a3708fc2b879a9cc37d9c93577c7c2db1f904d05
title: Patch Notes for B2B Commerce for Visualforce Spring ’19 (Version 4.10)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2b_commerce_rn_2019_spring_patches.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2b_commerce_rn_2019_spring_patches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bed9d43d6b3afcb48614b19009490322e40461309c2cb82711bf4fcb8d5f73cc
description: Patch notes for B2B Commerce.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Patch Notes for B2B Commerce for Visualforce Spring ’19 (Version 4.10)

Patch notes for B2B Commerce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Salesforce Compatibility</strong> Salesforce Classic and
            Lightning Experience for <strong>Enterprise</strong>, <strong>Performance</strong>,
            <strong>Unlimited</strong>, and <strong>Developer</strong> editions.
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <strong>B2B Commerce Compatibility</strong>
            </p>
            <p style="margin-bottom:0;">Any org updating to or installing
              a patch for B2B Commerce for Visualforce <strong>Summer ’19 (version
                4.10)</strong></p>
          </td>

        </tr>
      </tbody>
    </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2b_commerce_release_notes-264-0-0-production-enus/dd2bc651-f664-4278-bce2-a3d325362afb/images/icon_tip.png)

Tip

- If you install a particular build in a sandbox and test and validate against that version, ensure that you also install the _same_ build in production. For example, if you install build 3.142.1 in a sandbox, ensure that you also install build 3.142.1 in production.
- Make sure that you find the correct link for your org type before you proceed with installing a patch. For example, if you're already logged in to a production org, select the URL for a production org, not a sandbox. Reverting or canceling an installation isn't always possible.
- If you're installing B2B Commerce for Visualforce for the _first time_, install the most recent patch so that your implementation has the latest fixes. First, complete the _Set Up a Storefront_ steps in the [B2B Commerce for Visualforce Help](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/b2b_commerce_visualforce.pdf), and then complete any required upgrade steps for each patch that precedes the build you installed.
- Some fixes update default handlebars.js templates that render components on the storefront. If you've previously overridden a default template that receives a fix, reimplement your customizations based on the fixed version of the default template. This step ensures that custom code in your solution receives the benefit of the patch's fix.

## 3.142.37—March 1, 2024

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-37
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-37

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e138">ID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e141">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e138 ">W-14628878</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e141 ">
              <p>Added the ability to filter the static resources that the <code>ccrz.cc_util_UserInterface</code> API
                utility class queries. This query includes static resources that
                contain your storefront's product images, theme files, and so on.
                This enhancement works around limits in your org if you've installed
                multiple managed packages, and allows you to specify the static
                resource namespaces that you want to query. </p>
              <p style="margin-bottom:0;">UPGRADE IMPACT: To
                implement this filter in your org, create metadata for a new
                configuration in the User Interface module that uses the API
                name <code>nsList</code>. Then, in your
                storefront settings, set the value of this configuration to a
                comma-separated list of the namespaces that you want to query.
                Avoid spaces between comma values, and be sure to include the
                default <code>ccrz</code> namespace in
                the list. For example, enter <code>ccrz,<var>other-namespace</var></code> where
                <code><var>other-namespace</var></code> is a custom
                namespace that you want to include. For more information, see <em>Create Metadata for the Namespace List Configuration Added in a Patch</em> in the <a href="https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/b2b_commerce_release_notes.pdf" target="_blank">B2B Commerce for Visualforce Release Notes and Upgrade
                  Guide</a>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## 3.142.36—October 11, 2023

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-36
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-36

 
| ID | Fix |
| --- | --- |
| W-13887104 | Fixed an issue where the classic interface included an incorrect version of backbone.js when using minified JavaScript. This change updates the minified ccrz-libs-min.js for the classic interface to include version 1.3.3 of backbone.js. |

## 3.142.34—August 4, 2023

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-34
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-34

 
| ID | Fix |
| --- | --- |
| W-13881035 | Fixed an issue where the classic interface included an incorrect version of underscore.js. This change updates the `ccrz.cc_hk_UserInterface.standardIncludes` method for the classic interface to reference version 1.13.1 of underscore.js. The notes for patch 3.142.31 from December 8, 2021 incorrectly stated that this version was already updated for the classic interface (ID W-9877332). |

## 3.142.33—August 4, 2023

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-33
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-33

 
| ID | Fix |
| --- | --- |
| W-13171994 | Upgraded the versions of these JavaScript libraries distributed with the managed package: jquery-ui-custom.js from 1.13.1 to 1.13.2 and jquery.validate.js from 1.19.4 to 1.19.5. This change updates the `ccrz.cc_hk_UserInterface.standardIncludes` method for both the Bootstrap 3 and classic interfaces. For more information about the changes in these versions, see the [jquery-ui.js release notes](https://jqueryui.com/changelog/1.13.2/) and [jquery.validate.js](https://github.com/jquery-validation/jquery-validation/releases/tag/1.19.5) release notes. |

## 3.142.32—February 1, 2023

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-32
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-32

 
| ID | Fix |
| --- | --- |
| W-11148728 | Upgraded the versions of these JavaScript libraries distributed with the managed package: jquery-ui-custom.js from 1.12.1 to 1.13.1 and jquery.validate.js from 1.17.0 to 1.19.4. This change updates the `ccrz.cc_hk_UserInterface.standardIncludes` method for both the Bootstrap 3 and classic interfaces. For more information about the changes in these versions, see the [jquery-ui.js release notes](https://jqueryui.com/changelog/1.13.1/) and [jquery.validate.js](https://github.com/jquery-validation/jquery-validation/releases/tag/1.19.4) release notes. |

## 3.142.31—December 8, 2021

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-31
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-31

 
| ID | Fix |
| --- | --- |
| W-9877332 | Upgraded the versions of these JavaScript libraries distributed with the managed package: handlebars.js from 4.7.6 to 4.7.7 and underscore.js from 1.9.1 to 1.13.1. This change updates the `ccrz.cc_hk_UserInterface.standardIncludes` method for both the Bootstrap 3 and classic interfaces. For more information about the changes in these versions, see the [handlebars.js release notes](https://github.com/handlebars-lang/handlebars.js/blob/master/release-notes.md) and [underscore.js release notes](https://github.com/jashkenas/underscore/releases/tag/1.13.1). |
| W-9811680 | Fixed a potential vulnerability related to the My Orders section of the My Account page. |
| W-9811596 | Fixed a potential vulnerability related to cross-site scripting (XSS) when modifying storefront settings in CC Admin. |
| W-9811534 | Fixed an issue where an admin could potentially inject cross-site scripting (XSS) when creating custom configuration modules. |

## 3.142.30—September 9, 2021

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-30
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-30

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e575">ID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e578">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e575 ">W-9817426</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e578 ">
              <p>Fixed an issue where the CC Admin tab didn't load for a user
                whose admin profile didn't have Create access on the <code>E_Foo__c</code> object.
              </p>
              <p style="margin-bottom:0;">As a result of
                this change, a user with the admin profile can’t download files
                from <span class="menucascade"><strong class="uicontrol">CC Admin</strong> | <strong class="uicontrol">Global Settings</strong> | <strong class="uicontrol">Settings Loader</strong></span>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## 3.142.29—March 18, 2021

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-29
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-29

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e641">ID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e644">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e641 ">W-8509442</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e644 ">
              <p>Upgraded the version of the following default third-party
                JavaScript libraries that the managed package distributes: </p>
              <ul>
                <li><samp class="filepath">bootstrap.js</samp> to 3.4.1 (for Bootstrap
                  3-enabled themes only)</li>
                <li><samp class="filepath">handlebars.js</samp> to 4.7.6</li>
                <li><samp class="filepath">jquery-ui-custom.js</samp> to 1.12.1</li>
              </ul>
              <p>This change updates the <code>ccrz.cc_hk_UserInterface.standardIncludes</code>
                extension point method. For more information about the changes
                in these versions, see the appropriate release notes:</p>
              <ul>
                <li><a href="https://github.com/twbs/bootstrap/releases/tag/v3.4.1" target="_blank">Bootstrap release notes</a></li>
                <li><a href="https://github.com/handlebars-lang/handlebars.js/blob/master/release-notes.md" target="_blank">Handlebars release notes</a></li>
                <li><a href="https://jqueryui.com/" target="_blank">jQuery UI
                    release notes</a></li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e641 ">W-8115328</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e644 ">Fixed an issue where a subscription for a kit or dynamic kit
              didn't correctly evaluate recurring cost when adding to a cart or
              after pricing the cart.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e641 ">W-8019002</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e644 ">
              <p>Fixed an issue where the sharing rules for the following custom
                objects potentially exposed personal identifiable information (PII)
                in carts, orders, and addresses:</p>
              <ul>
                <li>CC Cart</li>
                <li>CC Contact Address</li>
                <li>CC Order</li>
              </ul>
              <p>These sharing rules were previously required for a
                storefront that allows a guest buyer to create a cart and check
                out. This fix removes the dependency on the specific sharing
                rules. Guest user carts and checkout continue to behave
                correctly without these rules. </p>
              <p style="margin-bottom:0;">UPGRADE IMPACT: After you
                install the patch, to remove the affected sharing rules and
                update sharing attributes in the default order confirmation
                email template, complete the steps in <em>Remove Sharing Rules for Carts, Orders, and Addresses</em> in the <a href="https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/b2b_commerce_release_notes.pdf" target="_blank">B2B Commerce for Visualforce Release Notes and Upgrade
                  Guide</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## 3.142.27—September 17, 2020

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-27
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-27

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e761">ID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e764">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e761 ">W-7976705</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e764 ">
              <p>Enabled the <code>Secure</code> attribute
                for the following cookies: </p>
              <ul>
                <li><code>apex__cc_anonymous_Country</code></li>
                <li><code>apex__cc_anonymous_Currency</code></li>
                <li><code>apex__cclgtkn</code></li>
                <li><code>apex__currCartId</code></li>
                <li><code>apex__effacc</code></li>
              </ul>
              <p>This attribute ensures that the managed package sends cookie
                data securely through an encrypted request over HTTPS protocol.
                For more information, see:</p>
              <ul>
                <li><em>(Mozilla Developers)</em> <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies" target="_blank">Using HTTP cookies</a></li>
                <li><em>(Open Web Application Security Project)</em> <a href="https://owasp.org/www-community/controls/SecureFlag" target="_blank">Secure Cookie Flag</a></li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e761 ">W-7953276</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e764 ">Fixed an issue where clicking the Show Pricing Tiers button on
              the Shopping Cart page caused the API to query all the user's
              entitled products. For price lists with a significant number of
              price list items, this issue could result in Apex CPU Limit
              exceptions.</td>

          </tr>
        </tbody>
      </table>

## 3.142.26—August 20, 2020

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-26
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-26

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e860">ID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e863">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e860 ">W-7561288</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e863 ">
              <p>Updated the default <code>ccrz.cc_hk_UserInterface</code> extension point class
                to distribute the latest stable, secure versions of jQuery (3.5.1)
                and jQuery Migrate (3.3.0). </p>
              <p style="margin-bottom:0;">UPGRADE IMPACT: This upgrade also
                introduces a breaking change where non-void HTML elements that
                use self-closing tags, such as <code>&lt;div/&gt;</code>, no longer render. This HTML
                compatibility change affects the default Handlebars templates
                included in the managed package, and can affect front-end
                extensions or customizations that you've already developed. For
                more details about the jQuery upgrade and the impact on the HTML
                used in your storefront, see the <em>Salesforce Knowledge</em>
                article, <a href="https://sfdc.co/b2b-commerce-classic-jquery-upgrade" target="_blank">Upgrade to jQuery 3.5.1 in B2B Commerce for Visualforce
                  Spring ’20 (Version 4.12) or Earlier</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## 3.142.25—July 13, 2020

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-25
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-25

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e928">ID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e931">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e928 ">W-7768457</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e931 ">Fixed an issue where the Apex batch jobs that refresh product
              index records failed because of Apex governor limits. This issue
              occurred when a product had over 5,000 price list items assigned,
              and one of the price lists was the storefront's master price list.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e928 ">W-7765036</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e931 ">
              <p>Fixed an issue where a buyer wasn't able to log in to the
                storefront. This issue occurred in an org that's resolved the security alerts for preventing
                unauthorized guest user access to their storefront data.
                If the user configured as the Default Record Owner owned multiple
                active carts that were abandoned, the heap size filled up. As a
                result, no registered users could log in. </p>
              <p>UPGRADE IMPACT: This
                fix updates the <code>ccrz.ccLogicUserLogin.determineStartURL()</code> logic
                provider method in the following ways:</p>
              <ul>
                <li>The call to <code>ccrz.ccApiUser.fetch()</code> specifies <code>ccrz.ccService.QUERYLIMIT =&gt;
                                            1</code> and <code>ccrz.ccService.WODAO =&gt; True</code>.</li>
                <li>The call to <code>ccrz.ccApiCart.fetch()</code> specifies <code>ccrz.ccService.QUERYLIMIT =&gt;
                                            1</code>.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e928 ">W-7646055</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e931 ">Fixed an issue where the <code>ccrz.ccServiceProductSpecIndex</code> data service provider
              class incorrectly queried <code>ccrz__E_ProductSpecIndex__c</code> records for all locales
              instead of filtering by a specific locale. This issue only affected
              performance, and didn’t impact any functionality.</td>

          </tr>
        </tbody>
      </table>

## 3.142.24—June 16, 2020

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-24
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-24

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e1030">ID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e1033">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1030 ">W-7456712</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1033 ">Fixed an issue where a buyer couldn't add a product to the cart
              when the product's SKU value exceeded 18 characters. This issue
              occurred when the buyer clicked the Add to Cart button from the
              Product Detail page.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1030 ">W-7453542</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1033 ">
              <p>Fixed potential security vulnerabilities in some extension point
                classes. </p>
              <p style="margin-bottom:0;">UPGRADE IMPACT: This fix deprecates the <code>ccrz.cc_hk_EffectiveAccount.fetchAccountData()</code>
                method.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1030 ">W-7398592</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1033 ">Added an enhancement to reduce CPU usage when retrieving <code>Schema</code> information. For example,
              this fix applies when adding a product to a cart and validating the
              cart's currency ISO code against the org's Active
              Currencies.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1030 ">W-7386327</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1033 ">Fixed an issue where subscriber extensions to the <code>ccrz.cc_api_ShippingAndHandling</code>
              extension point class couldn't perform HTTP/S callouts during
              Checkout flow.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1030 ">W-7371921</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1033 ">Fixed an out-of-date URL in an Apex method comment.</td>

          </tr>
        </tbody>
      </table>

## 3.142.23—February 18, 2020

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-23
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-23

 
| ID | Fix |
| --- | --- |
| W-7187149 | Fixed an issue where an invoice's Status field in the My Invoices section of the My Account page showed the invoice’s type, not status. |

## 3.142.22—January 31, 2020

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-22
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-22

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e1183">ID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e1186">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1183 ">W-7084961</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1186 ">Fixed an issue where fetching multiple carts with the Shopping
              Cart page version 2.0 resulted in a coupon being applied to the
              incorrect cart.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1183 ">W-7084775</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1186 ">
              <p>Partially fixed an issue where CC Page Labels with i18n entries weren't getting
                translated. This fix adds new page label records in several Visualforce components: </p>
              <ul>
                <li><samp class="filepath">cc_MiniCartDetailsRD.component</samp></li>

                <li><samp class="filepath">cc_MyAccountAddressBookRD.component</samp></li>

                <li><samp class="filepath">cc_MyAccountCartsRD.component</samp></li>

                <li><samp class="filepath">cc_MyAccountContactInfoRD.component</samp></li>

                <li><samp class="filepath">cc_MyAccountInvoicesRD.component</samp></li>

                <li><samp class="filepath">cc_MyAccountOrdersRD.component</samp></li>

                <li><samp class="filepath">cc_MyAccountStoredPaymentRD.component</samp></li>

                <li><samp class="filepath">cc_MyAccountSubscriptionNewRD.component</samp></li>

                <li><samp class="filepath">cc_MyAccountWishlistRD.component</samp></li>

                <li><samp class="filepath">cc_ProductDetailStandardRD.component</samp></li>

                <li><samp class="filepath">cc_ProductList.component</samp></li>

              </ul>
              <p>UPGRADE IMPACT: To add the page labels to your org, go to <span class="menucascade"><strong class="uicontrol">CC Admin</strong> | <strong class="uicontrol">Global Settings</strong> | <strong class="uicontrol">Data Loader</strong></span> and click <strong class="uicontrol">Upgrade B2B Commerce Settings</strong>
                after you upgrade.</p>
              <p style="margin-bottom:0;">This fix doesn't apply to the
                <samp class="filepath">cc_MyAccountChangePasswordRD.component</samp>, which renders the
                Change Password button. A fix for that component is deferred to an upcoming patch
                release.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1183 ">W-7074694</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1186 ">Fixed an issue where the Shopping Cart page (versions 2.0 and
              1.0) removed items from the cart after updating cart item quantities
              to resolve validation errors.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1183 ">W-7015927</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1186 ">Fixed an issue where the Product List page (version 1.0)
              performed a duplicate Apex remote action call. This issue occurred
              when the Join Filtering configuration of the Feature Filtering
              module was <samp>TRUE</samp>.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1183 ">W-6985633</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1186 ">Fixed an issue where setting <code>ccrz.ccApi.SZ_ASSC =&gt;
                                    false</code> in the <code>ccrz.ccApiCart.CLI_ENTITYNAME</code> sizing map for a <code>ccrz.ccApiCart.fetch()</code> method
              call still completed the related call to the <code>ccrz.ccApiProduct.fetch()</code>
              method instead of skipping it.</td>

          </tr>
        </tbody>
      </table>

## 3.142.20—December 19, 2019

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-20
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-20

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e1356">ID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e1359">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1356 ">Multiple items</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1359 ">
              <p>Fixed several issues that ensure that guest users can continue to self-register
                and create carts after you complete the required security alerts for guest
                security.</p>
              <p>UPGRADE IMPACT: Complete these steps:</p>
              <ul>
                <li>Install patch 3.142.20 to upgrade the
                  managed package. Be sure to update the available global data in the
                  Data Loader page of CC Admin after you install the patch.</li>

                <li>Complete the steps in <em>Resolve Guest User Security Alerts to Keep Your Storefronts Secure by Default</em> in the <a href="https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/b2b_commerce_release_notes.pdf" target="_blank">B2B Commerce for Visualforce Release Notes and Upgrade
                    Guide</a>. These
                  steps describe how to manually resolve each security alert.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## 3.142.19—November 22, 2019

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-19
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-19

 
| ID | Fix |
| --- | --- |
| W-6875116 | Fixed an issue where a read-only wish list didn't display in the My Templates section of the My Account page. |

## 3.142.18—October 16, 2019

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-18
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-18

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e1480">ID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e1483">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1480 ">Multiple items</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1483 ">
              <p>Fixed several issues that enhance the security of B2B Commerce
                for Visualforce custom objects against unauthorized access. These
                fixes don’t require any action after you upgrade.</p>
              <p>This patch
                removes a requirement to have the View All Users permission
                enabled on your storefront’s guest user profile. This permission
                was previously required to work around a Digital Experiences
                security fix. This change ensures that you’re providing the
                least privilege to guest users to help keep your storefront data
                secure, while still supporting self-registration.</p>
              <p style="margin-bottom:0;">UPGRADE
                IMPACT: If you previously enabled the View All Users permission,
                update your guest user profile to disable the View All Users
                permission.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1480 ">W-6593137</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1483 ">Fixed an issue where the picker dropdown for cloned wishlists
              didn't refresh upon refetch.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1480 ">W-6546258</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1483 ">
              <p>Fixed an issue where a product with a start date that’s valid for
                the current date didn’t appear on the storefront. This issue
                occurred because the product index included only price list items
                whose date ranges were valid for the time that the index was built.
                For example, a product with a start date of September 1 didn’t
                appear on the storefront on September 1, because the product index
                was built on August 15. With this fix, a price list item with a
                future Start Date is now included the next time you build a new
                product index.
              </p>
              <p style="margin-bottom:0;">If you start including future-dated products, the
                size of the index and time required to build it both
                increase.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1480 ">W-6536710</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1483 ">Fixed an issue where the storefront reverted to the default
              locale after a buyer selected a non-default locale and then failed a
              login attempt. This issue occurred for storefronts that support more
              than one locale and have enabled the Locale Switcher widget.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1480 ">W-6536694</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1483 ">Fixed a rare issue where the Product List page timed out while
              querying for products and filters.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1480 ">W-6440724</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1483 ">Fixed an issue where the Shopping Cart page version 2.0
              incorrectly displayed an error for an externally priced product with
              any status except Released.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1480 ">W-6398159</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1483 ">Fixed an issue where the Shopping Cart page version 2.0 didn't
              discount the price of a bundle when applying a Cart Total coupon
              .</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1480 ">W-6389414</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1483 ">Fixed an issue where externally priced products displayed
              incorrect prices on the Shopping Cart page version 2.0.</td>

          </tr>
        </tbody>
      </table>

## 3.142.16—August 14, 2019

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-16
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-16

 
| ID | Fix |
| --- | --- |
| W-6423365 | Fixed an issue where any details entered in the Contact Information form on the LLI Checkout page were incorrectly cleared after editing a Shipping Group address. |
| W-6393870 | Fixed an issue where autocomplete suggestions rendered outside of the search box. |
| W-6397993 | Fixed a rare issue with JavaScript null responses that could occur when using a logic override. |
| W-6350478 | Fixed an issue where the order confirmation email didn't send when a CSR placed an order on behalf of a registered buyer. This change adds access to the `cc_ctrl_Formatter` and `cc_util_Order` Apex classes on the default B2B Commerce CSR permission set. |
| W-6343720 | Fixed an issue where the tax amount was calculated incorrectly during checkout when multiple currencies were enabled for your storefront. |

## 3.142.12—July 16, 2019

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-12
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-12

 
| ID | Fix |
| --- | --- |
| W-6300941 | Fixed an issue where the estimated tax amount that’s calculated during checkout could be circumvented. |
| W-6295264 | Fixed an issue where a user couldn't place an order when the default checkout flow was overridden to remove the first two checkout steps. |
| W-6290377 | Fixed an issue where the Checkout page failed due to SOQL limits. This issue occurred when you enabled LLI checkout and set the Show Ship Options configuration of the Shipping Options module to FALSE. |
| W-6289664 | Fixed an issue where checkout couldn't complete when using CSR flow. This change updates Visualforce page access and object settings in the default B2B Commerce CSR permission set. |
| W-6285282 | Fixed an issue where passing transaction payment data as a JSON string or `Map<String, Object>` for a `ccrz.ccApiCart.place()` method call caused the call to fail. |
| W-6273196 | Fixed an issue where changing the Enabled configuration of the Header or Top Menu modules to FALSEdidn't hide the header or menu, respectively. |
| W-6090669 | Fixed an issue where the Add to Cart and Add to Batch buttons always displayed on the Product Detail page. This issue occurred even when setting the Show Add To Cart configuration of the Product Detail module to FALSE. This fix applies only to the Bootstrap 3 page templates because the configuration setting previously worked as expected for the classic page templates. |

## 3.142.10—July 1, 2019

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-10
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-10

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e1821">ID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e1824">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1821 ">W-6282203</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1824 ">
              <p>Fixed an issue where B2B Commerce for Visualforce failed to
                transfer ownership of a cart from a guest user to an authenticated
                user once the user self-registered. This failure occurred only when
                all following conditions were true: </p>
              <ul>
                <li>Your organization-wide default external access for the User
                  object was set to Private.</li>
                <li>The Experience Cloud site’s guest user profile had the View
                  All Users permission disabled.</li>
                <li>The Site User Visibility sharing setting was disabled.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1821 ">W-6267756</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1824 ">Fixed an issue where the effective account selector didn't
              correctly switch accounts. This issue occurred when the account
              being selected had only one default account address book (either a
              default shipping or default billing address).</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1821 ">W-6247589</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1824 ">Fixed issue where having a CC Account Address Book record with no
              CC Contact Address record relationship caused the Checkout page load
              to fail.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1821 ">W-6246528</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1824 ">Fixed an issue where an extra <code>&lt;head&gt;</code> tag appeared in the <code>&lt;body&gt;</code> tag as a result of the
              <code>apex:outputPanel</code> layout
              for the bot-enabled Product Detail page.
            </td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1821 ">W-6210498</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1824 ">Fixed an issue where no error appeared when a buyer created an
              address and saved it without entering any values for the new address
              record fields.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1821 ">W-6195939</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e1824 ">Added an error message for tax calculation on the Order Review
              page. To customize the error message, create a page label record
              named Checkout_TaxCalculationError.</td>

          </tr>
        </tbody>
      </table>

## 3.142.8—June 19, 2019

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-8
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-8

 
| ID | Fix |
| --- | --- |
| W-6195291 | Fixed an issue where an aggregated product didn't display an alternate image when a buyer clicked a thumbnail. |
| W-6185870 | Fixed an issue where the short description for an aggregated product was duplicated on the Product Detail page. |
| W-6173561 | Fixed an issue in Settings Loader in CC Admin that caused an Apex CPU time limit exception. This issue occurred when attempting to load a high volume of custom settings and object records. |
| W-6146981 | Added the Customize Application permission to the default B2B Commerce Admin permission set. This change grants permission to your admin users to modify B2B Commerce for Visualforce custom settings such as Application Settings and Storefront Settings. If you previously assigned this permission to the permission set assigned to your admin users, this fix doesn't affect those permissions. |
| W-6144236 | Fixed CRUD permissions for the CC Product Indices custom object on the default B2B Commerce Admin permission set. If you previously updated CRUD permissions on CC Product Indices for the permission set assigned to your admin users, this fix doesn’t affect those permissions. |
| W-6100488 | Fixed an issue where the Attribute Items window on the Order Review page incorrectly calculated the subtotal of ADC products. |
| W-6074505 | Fixed an issue where a category record that was missing a short description caused an error on the bot-enabled Product List page. |
| W-6065859 | Fixed an issue where adding multiple complex products to a cart at one time caused errors. |
| W-6053987 | Changed the behavior when deleting product index, site index, and product spec index records. Previously, B2B Commerce for Visualforce deleted the records but they were still available in the recycle bin, which affected performance when querying index data. Now, B2B Commerce for Visualforce permanently deletes the records in the recycle bin as part of the delete operation. |
| W-6015748 | Fixed an issue where the `cartChange` event didn't trigger when modifying cart items on the Shopping Cart page or in the mini-cart component. |

## 3.142.4—May 23, 2019

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-4
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-4

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e2075">ID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1757e2078">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e2075 ">Multiple items</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e2078 ">
              <p>Fixed several minor issues to enhance the admin experience when
                managing B2B Commerce for Visualforce custom objects. These fixes
                relate to Create-Read-Update-Delete (CRUD) access and field-level
                security (FLS) on B2B Commerce for Visualforce custom
                objects.</p>
              <p>This patch also includes a fix that enables a
                Cross-Site Request Forgery (CSRF) protection checkbox on all B2B
                Commerce Visualforce pages used for rendering CC
                Admin.</p>
              <p style="margin-bottom:0;">UPGRADE IMPACT: After installing this patch, update
                the permission set assigned to your admin users to include
                Create, Read, Edit, and Delete access on CC Product Indices.
                This step is required so that you can continue to build new
                product index records and keep the product data up to date on
                your storefront.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e2075 ">W-6126563</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e2078 ">Fixed an issue where attempting to load global data in CC Admin
              failed silently. With this fix, the B2B Commerce for Visualforce
              global data static resource no longer tries to insert data for the
              Account Number field on the standard account object.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e2075 ">W-6112237</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e2078 ">Fixed an issue where the Product Detail page couldn't show a
              decimal spec value for a spec with the Slider filter type.</td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e2075 ">W-6076305</td>

            <td data-label="Fix" class="slds-cell-wrap" style="vertical-align:top;" headers="d1757e2078 ">
              <p>Removed <code>cc_admin_Coupon.page</code> as the default <a href="https://help.salesforce.com/s/articleView?id=platform.links_customize_override.htm&amp;language=en_US" target="_blank">button
                  behavior</a> for the CC Coupon object. Now, clicking the New,
                Edit, or Clone button on the CC Coupon object uses a standard page,
                which removes all field dependency flows previously available with
                <code>cc_admin_Coupon.page</code>.
                The standard page also makes visible fields that were previously
                automated.
              </p>
              <p style="margin-bottom:0;">If your
                implementation doesn't currently use <code>cc_admin_Coupon.page</code>, this
                change doesn't impact you. Any existing customizations you've
                made to coupon pages for button behavior are preserved after you
                upgrade.</p>
            </td>

          </tr>
        </tbody>
      </table>

## 3.142.1—April 25, 2019

- Sandbox org URL: https://sfdc.co/b2bcommerce-pkg-sandbox-3-142-1
- Production org URL: https://sfdc.co/b2bcommerce-pkg-prod-3-142-1

 
| ID | Fix |
| --- | --- |
| W-5998759 | Fixed an issue where the name of a contact's account didn't display correctly in the Account Information section of the My Account page. |
| W-5974570 | Fixed an issue that prevented the localization of breadcrumb category names. |
| W-5968320 | Fixed an issue where the shipping options displayed in checkout were not filtering by the buyer’s currency. |
| W-5963681 | Fixed an issue where related products with the type CrossSell did not appear on the Shopping Cart page version 2.0. |
| W-5963647 | Fixed an issue where an applied coupon line item's name was blank on the Shopping Cart page version 2.0. |