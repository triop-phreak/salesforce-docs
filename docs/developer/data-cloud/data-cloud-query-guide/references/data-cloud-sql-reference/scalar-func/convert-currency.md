---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8b2edaab87623404eb9625cd71ea65d7fbfd04d715add0711d2009710ffa10f
title: CONVERT_CURRENCY and TRY_CONVERT_CURRENCY
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/convert-currency.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/convert-currency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f34a822d3c8ff25fdb16cb3fada5145eccded4af3c6568afcbbec28dfeeba10
products:
  - Data 360
---
# `CONVERT_CURRENCY` and `TRY_CONVERT_CURRENCY`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Converts a numeric amount from one currency to another by using exchange rates in an exchange rate table. Use this function when a missing exchange rate indicates invalid data and must return an error.

## Syntax

```sql
convert_currency(<amount>, <from_currency>, <to_currency>
  [, exchange_rate_table => TABLE(<exchange_rate_table>)])
```

## Arguments

### Required

- `<amount>`: Numeric amount to convert.
- `<from_currency>`: Source currency code as text.
- `<to_currency>`: Target currency code as text.

### Optional

- `exchange_rate_table`: A table expression containing exchange rates. If omitted, Data 360 uses static conversion rates synced from current Salesforce CRM org. Background processes use rates from default CRM org. In direct Hyper SQL sessions, set `exchange_rate_table` session setting or provide this argument.

The exchange rate table must contain text source and target currency columns, plus numeric numerator and denominator columns. Use one of these column-name sets.

| Schema                  | Source and Target Columns                        | Numerator and Denominator Columns                    |
| :---------------------- | :----------------------------------------------- | :--------------------------------------------------- |
| Generic                 | `from_iso_code`, `to_iso_code`                   | `rate_numerator`, `rate_denominator`                 |
| Data Model Object (DMO) | `FromISOCurrencyCode__c`, `ToISOCurrencyCode__c` | `RateNumeratorNumber__c`, `RateDenominatorNumber__c` |
| Data Lake Object (DLO)  | `FromISOCurrencyCode__c`, `ToISOCurrencyCode__c` | `RateNumerator__c`, `RateDenominator__c`             |

## Returns

Returns converted amount as `NUMERIC(38,18)`. Returns `NULL` when `<amount>` is `NULL`.

## Considerations

- Function calculates `<amount> * rate_numerator / rate_denominator`.
- Currency-code matching is case-sensitive.
- If no matching exchange rate exists, function returns error.
- If multiple rows match source and target currency codes, function returns error. Ensure each source-target currency pair has one exchange-rate row.
- Data 360 uses static conversion rates. It doesn't use dated exchange rates configured with Advanced Currency Management.
- In direct Hyper SQL sessions, function returns error if `exchange_rate_table` argument is omitted and session setting isn't configured.
- A zero `rate_denominator` returns division-by-zero error.
- When creating a calculated insight with currency measures, use `TRY_CONVERT_CURRENCY`. Include a target currency ISO dimension that uses same target currency for all currency measures.

## Examples

### Convert with Explicit Exchange Rate Table

Convert euros to US dollars by using an inline exchange rate table.

```sql
SELECT convert_currency(
  2.4,
  'EUR',
  'USD',
  exchange_rate_table => TABLE(
    SELECT
      'EUR'::text AS from_iso_code,
      'USD'::text AS to_iso_code,
      1.1 AS rate_numerator,
      1 AS rate_denominator
  )
) AS result;
```

Returns `2.640000000000000000`.

### Convert Values from Table

Convert amounts by using currency codes stored in table columns.

```sql
SELECT convert_currency(
  amount,
  currency_code,
  'USD',
  exchange_rate_table => TABLE(exchange_rates)
) AS amount_usd
FROM transactions;
```

## Related Documentation

- [TRY_CONVERT_CURRENCY](#convert_currency-and-try_convert_currency)
- [Numeric Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/datatype/numeric.md)
- [Scalar Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-functions.md)
- [Using Currencies in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_multi_currency_how_it_works.htm&release=264.0.0&type=5)
- [Considerations for Using Multiple Currencies in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_multi_currency_considerations.htm&release=264.0.0&type=5)
- [Manage Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_currency.htm&language=en_US)
