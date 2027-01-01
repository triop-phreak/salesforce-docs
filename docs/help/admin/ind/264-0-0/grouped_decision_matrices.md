---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c29058117cec47190f1c6f6d3b233bfee2c3ba230a99febf5448b7d075be0e88
title: Grouped Decision Matrices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grouped_decision_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grouped_decision_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bd567796ca70a7ca26980d453e6cd82ece20b4712dd49775ca28302deece3fc
description: With grouped matrices, you can group a matrix's data into different versions if several rows have the same column values. For example, in a matrix with age and gender-based transport fares, you can use gender as the matrix key, with male and female as the key values for the versions. This grouping prevents repeating male and female as row values in the matrix and groups the data for males in one version and females in another.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Grouped Decision Matrices

With grouped matrices, you can group a matrix's data into different versions if several rows have the same column values. For example, in a matrix with age and gender-based transport fares, you can use gender as the matrix key, with male and female as the key values for the versions. This grouping prevents repeating male and female as row values in the matrix and groups the data for males in one version and females in another.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

Matrix keys function as one of the input variables for lookups. Based on the key value you enter, only the matching version is considered for the lookup.

Here are some of the benefits of grouped decision matrices:

- Grouped decision matrices are suitable for scenarios that involve using several similar matrices: matrices with the same input headers and the same output headers.
- Grouped decision matrices improve management of data and reduce size requirements.
- Users who keep the decision matrix data up to date can create and activate new versions of a matrix without touching other versions.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example Property and Casualty Sample Use Case

An auto insurance carrier has different insurance rates for different jurisdictions, namely, states. The carrier wants to manage each jurisdiction separately, but doesn't want to create a separate calculation for each jurisdiction because all the calculations are the same.

So the carrier creates a different decision matrix group for each state by using Jurisdiction as the group key.

The input and output headers are the same, only the values differ. Each state's decision matrix group can be updated at a different time and new versions can be activated at different times.