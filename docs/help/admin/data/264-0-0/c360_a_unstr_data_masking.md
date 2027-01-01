---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3cbc0d2bd733abbffa9c6a49e2890d4839448be9841280cf1c679f0fea7872c
title: Unstructured Data Masking in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_unstr_data_masking.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_unstr_data_masking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 466fd8670fc469bdcd9bd2bf447fb6bbc4e72bd1108f52952ec3badb98efe91c
description: Protect sensitive information in unstructured files, such as PDFs, text documents, and HTML files, from unauthorized access. When you ingest unstructured data in Data 360, automatic tagging and masking policies hide personal, financial, and health details in search and query results.
products:
  - Data 360
release: "264"
---
# Unstructured Data Masking in Data 360

Protect sensitive information in unstructured files, such as PDFs, text documents, and HTML files, from unauthorized access. When you ingest unstructured data in Data 360, automatic tagging and masking policies hide personal, financial, and health details in search and query results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## Unstructured Data Masking Process

Tagging is the foundation for masking unstructured data. When Data 360 ingests unstructured files as unstructured data lake objects (UDLOs), it uses large language models (LLMs) to analyze the content and automatically apply metadata tags. For example, the LLM tags an email address such as mymail@example.com with `pii.email`. The LLM also detects sensitive content that follows no fixed pattern, such as free-text descriptions of personal, financial, or health information.

Automatic content tagging requires that you turn on Einstein in Setup. From Setup, in the Quick Find box, enter Einstein, and then select **Einstein Setup**. After data is tagged, masking policies hide sensitive fields in query results. A support rep, for instance, sees a customer’s purchase history, while details such as phone numbers and email addresses remain masked.

## Multiple Sensitive Data Type Matches

When a single value matches multiple data types, Data 360 fully masks the value to prevent accidental exposure. For example, in mariarodriguez@example.com, the full string matches an email address, while the substring rodriguez matches a last name. Rather than masking only the substring or displaying partial identifiers, Data 360 masks the complete value as **XXXXXXXXXXXXXXXXXXXXX**.

- **[Configure Automatic Content Tagging](https://help.salesforce.com/s/articleView?id=data.c360_a_configure_auto_content_tagging.htm&release=264.0.0&type=5)**  
    Automatically tag unstructured files and set a confidence threshold to control which detected tags Data 360 applies.