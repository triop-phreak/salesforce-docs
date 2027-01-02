---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d45ee0b1e8b877e1658e2176ce1f05d38299e432ef323296c525e07b2918b7cb
title: Set Up Fiscal Integration With SPI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/guides/fiscal-integration-via-spi.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/guide/fiscal-integration-via-spi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c36311af9781633b06d44470d6f3e7ccd10a25724f5e8db17a1334c81053ee2d
products:
  - Retail
---
# Set Up Fiscal Integration With SPI

With the Point of Sale (POS) Fiscal SPI, POS delegates fiscal operations to a merchant-provided system integrator (SI) connector. Your fiscal middleware or device fiscalizes completed transactions and records non-sale fiscal events, such as cash drawer and session events, according to the requirements of your fiscal region.

**note:** For details on this SPI, see [Fiscal SPI](https://developer.salesforce.com/docs/commerce/retail-cloud/references/fiscal-spi?meta=Summary) in the Point of Sale reference documentation.

For a complete list of POS APIs and SPIs, see [Point of Sale API, SPI, and Webhook Overview](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html).

## Fiscal SPI Operations

A single `FISCAL_SERVICE` connector serves all three fiscal operations. POS appends the operation path to the base endpoint that you configure, and calls each operation with the method listed in this table.

| Operation | Method and path | Purpose |
| --- | --- | --- |
| Fiscal Transaction SPI | `POST {base}/transaction` | Fiscalizes SALE, RETURN, EXCHANGE, and DUPLICATE_PRINT transactions after they're completed. Returns a fiscal transaction ID. |
| Fiscal Control Transaction SPI | `POST {base}/controlTransaction` | Notifies your fiscal middleware of non-sale fiscal events: LOGIN, LOGOUT, ABORT_TRANSACTION, CASH_IN, CASH_OUT, STORE_CLOSE, ZERO_RECEIPT, and DELETE_CART_ITEM. |
| Fiscal Health Check SPI | `GET {base}/health` | Verifies that your fiscal service is available before POS processes fiscal operations. Returns `UP` or `DOWN`. |

**note:** The health check is a GET request. The other two operations are POST requests. Make sure your endpoint accepts GET at `{base}/health`.

## Configure the Fiscal SPI

Complete this setup once. You don't need a separate connector for each fiscal operation.

### Create the FISCAL_SERVICE Connector

1. In CMS, go to **Store Management** | **Integrations** | **Custom API Connectors**.

2. Click **Create**.

3. For **Endpoint Name**, select **FISCAL_SERVICE (Fiscal Service)**.

4. For **API Endpoint**, enter only the base fiscal endpoint, without an operation path (for example, `https://sample/external/endpoint/fiscal`). POS appends `/transaction`, `/controlTransaction`, and `/health` when it calls each operation.

5. Specify the JSON headers for the API, for example, `{"Content-Type":"application/json"}`. The `Content-Type` header is required.

6. Save your changes.

CMS sets the Integration Type for the fiscal connector automatically, and you can't edit it.

### Create a Fiscalization Entry

Create a fiscalization configuration for the store's current country.

1. In CMS, go to **Store Management** | **Integrations** | **Fiscalization**.

2. Click **Create**. The dialog title includes the current country, for example, **US Fiscalization**.

3. Under **General Tax Info**, confirm that **Fiscalization Service** shows **SPI**.

4. For **Tax ID**, enter your company's identifier with the tax authorities. This field is required.

5. Click **Confirm**.

### Enable VAT

In CMS, go to **Store Management** | **Store Settings** | **Tax**, and set **valueAddedTaxEnabled** to `true`.
