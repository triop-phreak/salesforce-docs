---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8de080d62bef45a5b7953cd372ddbbafa4ef96d825732635344f05d7b5cc68d
title: Business Manager Module Data Replication in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_bm_module_data_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_bm_module_data_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd0c2e3a1b8f94413f8b0f29a00246029d92dc110a767323750eac7b1d09c8ab
description: The tables in this section map the data managed in Business Manager modules to data replication tasks.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Business Manager Module Data Replication in B2C Commerce

The tables in this section map the data managed in Business Manager modules to data replication tasks.

Each B2C Commerce Business Manager module manages data that you can replicate with a data replication task. The tables list the replication task for each Merchant Tools and Administration module and whether that task is global or site-specific.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

## Merchant Tools Modules

These tables map B2C Commerce Business Manager Merchant Tools modules to data replication tasks.

Content   
| Business Manager Module | Replication Task | Scope |
| --- | --- | --- |
| Libraries | Libraries | Global |
| Library Folder | Content Library | Site |
| Content Assets | Content Library | Site |
| Import & Export | N/A | N/A |

Customers   
| Business Manager Module | Replication Task | Scope |
| --- | --- | --- |
| Customers | N/A | N/A |
| Customer Groups | Customer Groups | Site |
| Snapshots | N/A | N/A |
| Batch Processes | N/A | N/A |
| Import & Export | N/A | N/A |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Custom Objects">
        <caption>Custom Objects</caption>
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d115941e231">Business&nbsp;Manager&nbsp;Module</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d115941e234">Replication&nbsp;Task</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d115941e237">Scope</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e231 ">Custom Object Editor</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e234 ">
              <ul>
                <li>Custom Object Types</li>

                <li>Custom Objects</li>

              </ul>
            </td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e237 ">
              <ul>
                <li>Custom Object Types: Global</li>

                <li>Custom Objects: Global and Site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e231 ">Batch Processes</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e234 ">N/A</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e237 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e231 ">Import &amp; Export</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e234 ">N/A</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e237 ">N/A</td>

          </tr>
        </tbody>
      </table>

SEO   
| Business Manager Module | Replication Task | Scope |
| --- | --- | --- |
| URL Rules | Storefront URLs | Site |
| URL Redirects | Storefront URLs (Redirects) | Site |
| Dynamic Mapping | Storefront URLs (Redirects) | Site |
| Static Mapping | Storefront URLs (Redirects) | Site |
| Robots | System Preferences | Site |
| Aliases | N/A | N/A |
| Customer CDN Settings |   |   |
| Sitemaps | N/A | N/A |
| URL Request Analyzer | N/A | N/A |

Products and Catalogs   
| Business Manager Module | Replication Task | Scope |
| --- | --- | --- |
| Products | Catalogs | Global |
| Product Sets | Catalogs | Global |
| Catalogs | Catalogs | Global |
| Catalogs (Beta) | Catalogs | Global |
| Product Options | Catalogs | Global |
| Variation Attributes | Catalogs | Global |
| Recommendations (explicit) | Catalogs | Global |
| Price Books | Price Books | Global |
| Inventory Lists | N/A | N/A |
| Catalog Feeds | N/A | N/A |
| Batch Processes | N/A | N/A |
| Import & Export | N/A | N/A |

Ordering   
| Business Manager Module | Replication Task | Scope |
| --- | --- | --- |
| Orders | N/A | N/A |
| Taxation | Taxation | Site |
| Payment Processors | Payment | Site |
| Payment Methods | Payment | Site |
| Shipping Methods | Shipping Methods | Site |
| Import & Export | N/A | N/A |
| Customer Service Center | CSC Settings | Global |

Search   
| Business Manager Module | Replication Task | Scope |
| --- | --- | --- |
| Search Indexes | Search Indexes | Site |
| Search Index Rebuild Schedule | N/A | N/A |
| Search Index Query Testing | N/A | N/A |
| Search Dictionaries | Search Indexes | Site |
| Searchable Attributes | Search Indexes | Site |
| Search Driven Redirects | Search Indexes | Site |
| Stop Word Dictionary | Search Indexes | Site |
| Category Name Exclusions | Search Indexes | Site |
| Synonym Dictionary | Search Indexes | Site |
| Hypernym Dictionary | Search Indexes | Site |
| Compound Word Dictionary | Search Indexes | Site |
| Common Phrase Dictionary | Search Indexes | Site |
| Search Suggestions | Search Indexes | Site |
| Stemming Exceptions | Search Indexes | Site |
| Sorting Rules | Sorting | Site |
| Storefront Sorting Options | Sorting | Site |
| Search Preferences | Preferences | Site |
| Import & Export | N/A | N/A |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Online Marketing">
        <caption>Online Marketing</caption>
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d115941e993">Business&nbsp;Manager&nbsp;Module</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d115941e996">Replication&nbsp;Task</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d115941e999">Scope</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e993 ">Campaigns</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e996 ">Campaigns</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e999 ">Site</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e993 ">A/B Tests</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d115941e996 ">
              <ul>
                <li>A/B Tests</li>

                <li>A/B Tests and Experiences</li>

              </ul>
            </td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e999 ">Site</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e993 ">Promotions</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e996 ">Campaigns</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e999 ">Site</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e993 ">Content Slots</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e996 ">Content Slots</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e999 ">Site</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e993 ">Coupons</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e996 ">Coupons</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e999 ">Site</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e993 ">Source Code Groups</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e996 ">Source Codes</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e999 ">Site</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e993 ">Active Data (feed definitions only)</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e996 ">Active Data Feeds</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e999 ">Site</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e993 ">Stores</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e996 ">Stores</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e999 ">Site</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e993 ">Gift Certificates</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e996 ">N/A</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e999 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e993 ">Import &amp; Export</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e996 ">N/A</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e999 ">N/A</td>

          </tr>
        </tbody>
      </table>

Analytics   
| Business Manager Module | Replication Task | Scope |
| --- | --- | --- |
| All reports | N/A | N/A |

Site Preferences   
| Business Manager Module | Replication Task | Scope |
| --- | --- | --- |
| Locking | Preferences | Site |
| Baskets | Preferences | Site |
| A/B Tests |   | Site |
| Locales | Preferences | Site |
| Currencies | Sites | Global |
| Source Codes |   |   |
| Gift Certificates | N/A | N/A |
| Search Preferences | Preferences | Site |
| Sequence Numbers | Preferences | Site |
| Order | Preferences | Site |
| Coupons |   |   |
| Promotions |   |   |
| Storefront Toolkit |   |   |
| Storefront URLs | Storefront URLs | Site |
| Custom Preferences | Custom Preferences | Site |
| Pinterest Commerce |   |   |
| Privacy |   |   |
| Customer Service Center Preferences |   |   |
| Apple Pay |   |   |

## Administration Modules

These tables map Business Manager Administration modules to data replication tasks.

Organization   
| Business Manager Module | Replication Task | Scope |
| --- | --- | --- |
| Organization Profile | N/A | N/A |
| Users | N/A | N/A |
| Roles & Permissions | N/A | N/A |
| WebDAV Client Permissions | WebDAV Client Permissions | Global |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Sites">
        <caption>Sites</caption>
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d115941e1527">Business&nbsp;Manager&nbsp;Module</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d115941e1530">Replication&nbsp;Task</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d115941e1533">Scope</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1527 ">Manage Sites</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1530 ">Sites</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1533 ">Global</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1527 ">Customer Lists</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1530 ">Customer Lists</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1533 ">Global</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1527 ">Content Libraries</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1530 ">
              <ul>
                <li>Content Library (site-specific)</li>

                <li>Libraries (shared)</li>

              </ul>
            </td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1533 ">
              <ul>
                <li>Content Library: Site</li>

                <li>Libraries: Global</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1527 ">Batch Processes</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1530 ">N/A</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1533 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1527 ">Embedded CDN Settings</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1530 ">&nbsp;</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1533 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Site Development   
| Business Manager Module | Replication Task | Scope |
| --- | --- | --- |
| Development Setup | N/A | N/A |
| Code Deployment | N/A. See [Code Replication](https://help.salesforce.com/s/articleView?id=cc.b2c_code_replication.htm&release=264.0.0&type=5 "Code replication transfers a code version from staging to a development or production instance and activates it on the target instance."). | N/A |
| System Object Types | N/A | N/A |
| Custom Object Types | Custom Object Types | Global |
| Custom Error Pages | N/A | N/A |
| Custom Maintenance Pages | N/A | N/A |
| Deprecated API Usage | N/A | N/A |
| Import & Export | N/A | N/A |
| Site Import & Export | N/A | N/A |
| Open Commerce API Settings | OCAPI Settings | Global |
| Customer Service Center Settings | CSC Settings | Global |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Global Preferences">
        <caption>Global Preferences</caption>
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d115941e1804">Business&nbsp;Manager&nbsp;Module</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d115941e1807">Replication&nbsp;Task</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d115941e1810">Scope</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">Locales</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">Preferences</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">Global</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">Instance Time Zone</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">Preferences</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">Global</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">Change History</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">&nbsp;</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">OAuth2 Providers</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">OAuth Providers</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">Global</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">
              <p>Security</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Configure the global security preference
                    <strong class="uicontrol">Enforce HTTPS</strong> separately for each instance. The Preferences replication
                    task doesn't replicate this setting.
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">Preferences</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">Global</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">Store Locator Data</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">Geolocations</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">Global</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">Page Meta Tags</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">Page Meta Tags</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">Global</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">Feature Switches</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">&nbsp;</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">Order Search</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">Preferences</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">Site</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">Sequence Numbers</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">Preferences</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">Global</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">Products</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">&nbsp;</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">Retention Settings</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">&nbsp;</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">Import &amp; Export</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">N/A</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">Global Timeouts</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">&nbsp;</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">Custom Preferences</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">Preferences</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">Global</td>

          </tr>
          <tr class="">
            <td data-label="Business&nbsp;Manager&nbsp;Module" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1804 ">B2C Commerce Einstein Data Privacy Agreement</td>

            <td data-label="Replication&nbsp;Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1807 ">N/A</td>

            <td data-label="Scope" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d115941e1810 ">N/A</td>

          </tr>
        </tbody>
      </table>

Operations   
| Business Manager Module | Replication Task | Scope |
| --- | --- | --- |
| Job Schedules | N/A | N/A |
| Job History | N/A | N/A |
| Job Schedules (deprecated) | N/A | N/A |
| Job History (deprecated) | N/A | N/A |
| Job Statistics | N/A | N/A |
| Import & Export | N/A | N/A |
| GMV Reports | N/A | N/A |
| Custom Log Settings | N/A | N/A |
| Code Profiler | N/A | N/A |
| Pipeline Profiler | N/A | N/A |
| Quota Status | N/A | N/A |
| Change History | N/A | N/A |
| Encryption Keys | N/A | N/A |
| Private Keys and Certificates | N/A | N/A |
| Services |   |   |
| Service Status | N/A | N/A |
| IP Address Geolocation Data | N/A | N/A |
| Predictive Intelligence |   |   |

#### See Also

- [Global Data Replication Tasks](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_tasks.htm&release=264.0.0&type=5 "Global data replication tasks handle data that applies to your entire organization, such as catalogs and price books.")
- [Create a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&release=264.0.0&type=5 "Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.")