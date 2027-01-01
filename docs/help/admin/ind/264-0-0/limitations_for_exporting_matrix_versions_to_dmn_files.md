---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8641f0fe955bd54b2f5f932cf2cc8c81ceb5294450ca5be3bcc092ec6b59d2fa
title: Limitations for Exporting Matrix Versions to DMN Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/limitations_for_exporting_matrix_versions_to_dmn_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.limitations_for_exporting_matrix_versions_to_dmn_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c5664f82594bc8e578cd81de191e1201e467d108ad25dc6631ecc132188706c
description: Decision matrix versions can be exported to Decision Model Notation (DMN) files from the Business Rules Engine app or by using Connect REST API. Before you attempt to export a matrix version, review these limitations.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Limitations for Exporting Matrix Versions to DMN Files

Decision matrix versions can be exported to Decision Model Notation (DMN) files from the Business Rules Engine app or by using Connect REST API. Before you attempt to export a matrix version, review these limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

- Decision matrix versions can’t be exported to DMN files if the version columns are of the data type Text Range or Number Range.
- Columns with Currency and Boolean data types are converted to Number data type in the exported file.
- The export fails if the DMN file size exceeds 2 GB.