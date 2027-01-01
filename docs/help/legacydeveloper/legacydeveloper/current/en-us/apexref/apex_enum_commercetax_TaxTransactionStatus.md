---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5212156c32a9e2bd9a041ded80e21e6766fdf4d38d3940b5c17d46fc6347e1bd
title: TaxTransactionStatus Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_commercetax_TaxTransactionStatus.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_commercetax_TaxTransactionStatus.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7cb88adc347932a93e40871c0d87d37663a6a5ee9f55d9bbea84b80c6fb0e20
description: Shows whether the tax transaction has been committed or uncommitted.
---
# TaxTransactionStatus Enum

Shows whether the tax transaction has been committed or uncommitted.

## Usage

Used by the [CalculateTaxResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_CalculateTaxResponse.htm#apex_class_commercetax_CalculateTaxResponse "Sets the values of the tax transaction following a response from the external tax engine. Extends the AbstractTransactionResponse class and is the top-level response class.") class method.

## Enum Values

The commercetax.TaxTransactionStatus enum includes these values.

| Value | Description |
| --- | --- |
| Committed | Tax has been calculated and committed. |
| Uncommitted | Tax has been calculated but hasn't been committed. |