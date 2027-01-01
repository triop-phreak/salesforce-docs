---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98b4a4982f1a0005b4eefe76b34836d6f4eb94bc2f6b2dfb3aca91af9dc309d9
title: Dataloader from MuleSoft FAQ
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dataloader/dataloader-help/guides/product-faqs.md
canonical_url: https://developer.salesforce.com/docs/platform/dataloader/guide/product-faqs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3ed8ce6a5e08c21e5aa6afbcc531ed6d58c13b79f644fb9c3d95339cff9eb45
products:
  - MuleSoft
---
# Dataloader from MuleSoft FAQ

Find answers to common questions about how Dataloader from MuleSoft works in the browser, what it costs, how data and credentials are handled, and how to use features such as the Bulk API.

**On this page:**

- [What is Dataloader from MuleSoft?](#what-is-dataloader-from-mulesoft)
- [Do I have to install anything on my computer?](#do-i-have-to-install-anything-on-my-computer)
- [What browsers are supported, and which are recommended?](#what-browsers-are-supported-and-which-are-recommended)
- [Do I need to register to use Dataloader from MuleSoft?](#do-i-need-to-register-to-use-dataloader-from-mulesoft)
- [Do you store my credentials?](#do-you-store-my-credentials)
- [How much does Dataloader from MuleSoft cost?](#how-much-does-dataloader-from-mulesoft-cost)
- [Can I use my Experience Cloud or portal credentials?](#can-i-use-my-experience-cloud-or-portal-credentials)
- [What source file formats do you support?](#what-source-file-formats-do-you-support)
- [How do I manage multiple connections?](#how-do-i-manage-multiple-connections)
- [Are the CSV files I upload stored anywhere?](#are-the-csv-files-i-upload-stored-anywhere)
- [What boolean (checkbox fields) values do you support?](#what-boolean-checkbox-fields-values-do-you-support)
- [What is an upsert?](#what-is-an-upsert)
- [When should I use the Bulk API option?](#when-should-i-use-the-bulk-api-option)

## What is Dataloader from MuleSoft?

Dataloader from MuleSoft is a web-based tool to import and export information from Salesforce.

## Do I have to install anything on my computer?

No. Dataloader from MuleSoft is 100% web-based. Nothing to download or install.

## What browsers are supported, and which are recommended?

For the best experience, use the latest stable versions of Chrome, Firefox, Safari, and Microsoft Edge. Keep your browser updated.

## Do I need to register to use Dataloader from MuleSoft?

No. There is no registration process. To log in, use your Salesforce credentials.

## Do you store my credentials?

No. Dataloader from MuleSoft uses OAuth authentication, so Salesforce always manages your credentials.

## How much does Dataloader from MuleSoft cost?

Salesforce offers a subscription at no additional cost. If you need higher limits, see [pricing for Professional and Enterprise plans](https://dataloader.io/pricing).

## Can I use my Experience Cloud or portal credentials?

Yes. You can use **any** set of Salesforce credentials.

## What source file formats do you support?

Dataloader from MuleSoft supports only CSV (comma-separated values) files. The app processes any file regardless of the extension as long as the file format is correct.

## How do I manage multiple connections?

Connections are separate per user, org, and environment. If you use production and sandbox, you typically need a connection for each. That can mean separate Free or Professional accounts, or one [Enterprise setup with multiple Salesforce connections](https://developer.salesforce.com/docs/platform/dataloader/guide/manage-salesforce-connections.md).

## Are the CSV files I upload stored anywhere?

Dataloader from MuleSoft stores CSV files you use for import/export tasks in its database, so you can re-run tasks without uploading or downloading files again.

Only you have access to your CSV files. No other user, inside or outside your company, can access your data. Dataloader encrypts and secures all data. For more information, see the [privacy policy on dataloader.io](https://dataloader.io/terms).

## What boolean (checkbox fields) values do you support?

The supported boolean values are: true/false, True/False, TRUE/FALSE, T/F, Y/N, Yes/No, YES/NO, 1/0.

## What is an upsert?

Update-Insert. An upsert updates a record if it exists, or inserts it if it doesn’t, based on the ID you provide as a key. You can also use external IDs with upsert operations. For more information, see [upsert()](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_upsert.htm).

## When should I use the Bulk API option?

In most cases, the Bulk API is significantly faster than the SOAP-based API for loading large numbers of records. With the Bulk API, you can load and export bigger batches and use parallel processing to improve performance. The Bulk API also uses far fewer API calls than the Batch API for batches larger than 1,000 records. Note that the Bulk API doesn’t support related queries.

For small imports of a few hundred records or fewer, keep the Bulk API option disabled.

## See Also

- [Get Started with Dataloader from MuleSoft](https://developer.salesforce.com/docs/platform/dataloader/guide/get-started.md)
- [Dataloader from MuleSoft and Salesforce Data Loader](https://developer.salesforce.com/docs/platform/dataloader/guide/dataloader-vs-salesforce-data-loader.md)
- [Importing Data into Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/import-data.md)
- [Export Data from Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/export-data.md)
- [Best Practices for Data Import](https://developer.salesforce.com/docs/platform/dataloader/guide/data-import-best-practices.md)
- [_Salesforce Developers_: upsert()](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_upsert.htm)
