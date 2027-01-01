---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 236816cec277ebc02a2261821a39ff149f48f1aa42ae4db51feb15dea9f49f76
title: Content Harmonization Known Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_content_harmonization_known_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_content_harmonization_known_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c066b4e7dbd8ae9f4f9023853397f8338cd674e8c26a6ee4661e34649357ad7e
description: Certain functionalities aren't available for content harmonization. Keep these limitations in mind while harmonizing content and viewing it on the Content Viewer.
products:
  - Data 360
release: "264"
---
# Content Harmonization Known Limitations

Certain functionalities aren't available for content harmonization. Keep these limitations in mind while harmonizing content and viewing it on the Content Viewer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## Limitations for Unstructured Content Harmonization

**Harmonization Process**:

- See [Unstructured Data File Formats and Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect.htm&release=264.0.0&type=5 "Data 360 supports multiple file formats and connector types for unstructured data.") for a list of supported file types and sizes for unstructured data.
- The harmonization pipeline currently skips files that fail to harmonize, but still indexes these files for search.
- The harmonization process doesn’t yet automatically generate a table of contents; file-splitting isn’t available yet.
- The harmonization process currently doesn’t retain document styling.
- You can’t currently view real-time progress or status of harmonization processing.

**Content Viewer Experience**:

- The Content Viewer doesn’t currently convert PDF files into HTML. It displays them using the built-in PDF viewer.
- Non-PDF files that aren’t harmonized automatically open in the original source view.
- The Content Viewer reformates the harmonized output into a consistent, unified style, discarding the unique styling of the original source.
- Relative links currently appear broken. See [Content Harmonization Troubleshooting Guide](https://help.salesforce.com/s/articleView?id=data.c360_a_content_harmonization_troubleshooting_guide.htm&release=264.0.0&type=5 "Tips for troubleshooting issues that can occur when you harmonize content in Data 360.")