---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4380675fc76da9f571fde71a2e6f61e368ef86f8f1eadeb966ccd2998bec0f60
title: Merchant Configuration and API Integration Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_pay_gate_merch_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_merch_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c3b1bd15d7136016039280efb10d46bf70ff8eef2169021187b24afd0000df4
description: Merchants in the CMS have key properties such as their name, locale, region, and currency support. Using Cloud configuration details, Point of Sale connects to the merchant's e-commerce platform. View the merchant's developer credentials, API keys, and related API usage details for efficient API management. You can also determine if the environment is active and if it's a store merchant.
products:
  - Commerce
release: "264"
---
# Merchant Configuration and API Integration Fields

Merchants in the CMS have key properties such as their name, locale, region, and currency support. Using Cloud configuration details, Point of Sale connects to the merchant's e-commerce platform. View the merchant's developer credentials, API keys, and related API usage details for efficient API management. You can also determine if the environment is active and if it's a store merchant.

## Merchant Configuration Fields

Admins can refer to the Merchant Configuration page in Point of Sale CMS to review general, checkout, and region settings for a merchant.

Access Merchant Configuration in CMS by going to Advanced > Merchant Configuration.

### General Settings

The General Settings fields define core merchant environment settings, including merchant activation and currency code.

 
| Field | Description |
| --- | --- |
| Merchant Name | Name of the merchant |
| Is Active | Activates the merchant account |
| Logo Image URL | URL of the merchant’s logo |
| Currency Code | Merchant's currency code |
| Deeplink URL Scheme | Merchant's deep link URL scheme |
| PS API Key | Point of Sale API key of the merchant |
| Default Merchant | Toggle to set current merchant's locale and region as the merchant default. Otherwise, en\_US/US will be used as the default. |
| Has Pagerduty Check | Point of Sale backend enables this toggle only if the merchant is going live, sending PageDuty alerts |
| Parent Group | Merchant parent name for merchants belonging to a parent group |
| APNS\_PRODUCTION\_ARN | Merchant production notification Amazon Resource Name (ARN), used to uniquely identify AWS resources |
| FCM\_PRODUCTION\_ARN | Firebase Cloud Management production notification ARN |

### Checkout Settings

The Checkout Settings fields cover security settings, API configurations, custom implementations, and the automation of various parameters, including API paths and content types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116092e197">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116092e200">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">Add to Cart</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">Request path, toggled on if the path is secure</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">Add to Cart Request Parameters</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">Cart Request parameters, if applicable, configuration is to be done by Point of Sale backend</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">Response Cookie List</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">List of cookie names expected in the merchant backend API responses, if applicable, configuration is to be done by Point of Sale backend</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">Response Header List</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">An array of header keys expected in the merchant backend API responses, if applicable, configuration is to be done by Point of Sale backend</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">customCartImplClass</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">
                  <p>The classpath for the merchant custom cart implementation is automatically populated by the Point of Sale backend. If you are integrating with NetSuite, you will need to update the URL accordingly.</p>
                  <p>Below is an example of the URL format for a NetSuite integration:</p>
                  <p style="margin-bottom:0;">NetSuite: com.predictspring.integration.netsuite.NetSuiteCartService</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">customOrderImplClass</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">
                  <p>The classpath for the merchant custom order implementation is automatically populated by the Point of Sale backend. If you are integrating with NetSuite, you will need to update the URL accordingly.</p>
                  <p>Below is an example of the URL format for a NetSuite integration:</p>
                  <p style="margin-bottom:0;">NetSuite: com.predictspring.integration.netsuite.NetSuiteOrderService</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">customAccountDataImplClass</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">
                  <p>The classpath for the merchant custom account data implementation is automatically populated by the Point of Sale backend. If you are integrating with NetSuite, Salesforce, or SPIs, you will need to update the URL accordingly.</p>
                  <p>Below are examples:</p>
                  <ul>
                    <li>NetSuite: com.predictspring.integration.netsuite.NetSuiteAccountDataService</li>

                    <li>SF OMS: com.predictspring.integration.sf.SalesForceAccountDataService</li>

                    <li>SPI: com.predictspring.integration.spi.service.SpiAccountDataService</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">customAccountImplClass</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">
                  <p>The classpath for the merchant custom account implementation is automatically populated by the Point of Sale backend. If you are integrating with NetSuite, Salesforce, or SPIs, you will need to update the URL accordingly.</p>
                  <p>Below are examples:</p>
                  <ul>
                    <li>NetSuite: com.predictspring.integration.netsuite.NetSuiteAccountService</li>

                    <li>SF OMS: com.predictspring.integration.sf.SalesForceAccountService</li>

                    <li>SPI: com.predictspring.integration.spi.service.SpiAccountService</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">API Root Path</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">API root path, if applicable, Point of Sale backend will auto-populate this field</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">Request Content Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">Request content type, if applicable, Point of Sale backend will auto-populate this field</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">Referer</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">Referer, if applicable, Point of Sale backend will auto-populate this field</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">Multi Locale Support</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">Multi-locate support, if applicable, Point of Sale backend will auto-populate this field</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">Store URL</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">Store's website URL, if applicable, Point of Sale backend will auto-populate this field</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">oAuth Host</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">oAuth hostname, if applicable, Point of Sale backend will auto-populate this field</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">Client Secret</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">Client secret, if applicable, Point of Sale backend will auto-populate this field</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">Partner ID</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">Partner ID, if applicable, Point of Sale backend will auto-populate this field</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e197 ">Custom Attributes Json</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116092e200 ">Custom attributes JSON, if applicable, Point of Sale backend will auto-populate this field</td>

              </tr>
            </tbody>
          </table>

### Merchant Region Configuration

The Merchant Region Config settings cover region creation and management, including locale, currency, and language configurations.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Only users with CMS Admin roles can create MLRs. Click +Add New to create a new MLR.

 
| Field | Description |
| --- | --- |
| Region | For a new MLR, two-letter country code for the region |
| Currency | For a new MLR, three-letter currency code for the region |
| Default Language | For a new MLR, primary language code for the region |
| Multi-Language Support | For a new MLR, enable if the region supports multiple languages |
| Additional Language(s) | For a new MLR with multi-language support enabled, list of additional supported language codes |

## API Integration Fields

Discover details of the developer credentials and API usage settings for a merchant configuration in the CMS.

Access API Integrations in CMS by going to Advanced > API Integrations.

### Developer Credentials

The Developer Credentials fields are auto-generated when a merchant is provisioned. They are not editable and are used as part of the [Point of Sale API Developer Guide](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-developer-guide.html).

![A configuration screen shows developer credentials settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_pay_gate_merch_config_api_fields_dev_cred.png)

 
| Field | Description |
| --- | --- |
| Client ID | Required to generate OAuth tokens for the PredictSpring-Token header |
| Client Secret | Required to generate OAuth tokens for the PredictSpring-Token header |
| Merchant API Key | Merchant API key |
| PredictSpring Secret | Point of Sale API secret |

### API Usage

The API Usage Settings fields aren't editable and are used for API management. They encompass the monthly request limit, usage tracking, rate regulation per second, and burst handling for unexpected surges for a merchant environment.

![A configuration screen shows API usage settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_pay_gate_merch_config_api_fields_api_use.png)

 
| Field | Description |
| --- | --- |
| Quote | Maximum number of permitted API requests per month |
| Remaining Quota | Number of API requests remaining for current month |
| Rate Limit | Maximum number of API requests allowed per second |
| Burst Rate Limit | Maximum number of API requests allowed in a burst that exceeds API rate limit |