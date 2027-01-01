---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c508f7f244fb221b3728aebd1e3c840ca1cb0df8d5de9ee8d74e93b59b76d455
title: Set Up Payment Reconciliation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_payment_reconciliation_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5576e53e4258409187c792c4aadb46b7ff5cbfd60d619a33aa2775dc620dc421
description: Set up payment reconciliation by preparing your payment data in Data 360 and deploying the payment reconciliation data kit that Billing uses to match payments against your invoices.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Payment Reconciliation

Set up payment reconciliation by preparing your payment data in Data 360 and deploying the payment reconciliation data kit that Billing uses to match payments against your invoices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100392e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100392e73 ">To set up payment reconciliation and deploy data kits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100392e73 ">
              <p>Billing Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud Architect permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Establish Data Connection with Data 360](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup_data_connection.htm&release=264.0.0&type=5)**  
    Billing uses unstructured Data 360 connectors to ingest unstructured data in payment documents such as payment advice documents and payment proof documents.
- **[Process Data by Using Document AI](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup_document_ai.htm&release=264.0.0&type=5)**  
    Use Document AI to extract structured data from the ingested payment advice and payment proof documents. Document AI reads each document and writes the extracted values into an output data lake object (DLO), a structured table whose columns represent the fields that you want to capture. You define one output DLO for payment advice and one for payment proof, and Document AI populates them as it processes your documents. Edit or delete any fields or tables in a DLO as needed.
- **[Create a Custom Batch Data Transform](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup_batch_transform.htm&release=264.0.0&type=5)**  
    After Document AI parses your payment advice and payment proof files, convert the numeric and text fields that represent currency and date values into the currency and date data types that payment reconciliation requires.
- **[Create a Vector Search Index](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup_vector_search.htm&release=264.0.0&type=5)**  
    Enhance the searchability of your data by creating a vector search index on the Account object.
- **[Set Up the Ingestion API Connector](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup_ingestion_api.htm&release=264.0.0&type=5)**  
    Upload and save a JSON-formatted schema to create the output data lake objects (DLOs) for payment reconciliation.
- **[Deploy the Payment Reconciliation Data Kit](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup_deploy_data_kit.htm&release=264.0.0&type=5)**  
    The Payment Reconciliation data kit bundles the data model objects, batch data transforms, data actions, and a data action target that reconcile your payments.