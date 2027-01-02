---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 528c7c682710bc0a47d3572aecdb8ebeadbb76c8e3fbaf625d3653d8b53ef61d
title: FORECAST
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/set-returning-func/forecast.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/forecast.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 704a43cc50570db7f763ec81789582feadf9eb0ac7d6a55ad6f341acea6d9236
products:
  - Data 360
---
# `FORECAST`

**Applies to:** ✅ Data 360 SQL ❌ Tableau Hyper API

Use `forecast` to generate predictions from historical time series data with a Data 360 forecasting model.

## Syntax

Use this syntax to call `FORECAST`.

```sql
forecast(
  <model_name>,
  <input_table>,
  [start_timestamp => <start_timestamp>],
  [frequency => <frequency>],
  [end_timestamp => <end_timestamp> | number_of_forecasts => <number_of_forecasts>],
  timestamp_column => DESCRIPTOR(<timestamp_column> <data_type>),
  forecast_columns => DESCRIPTOR(<forecast_column> <data_type>),
  [confidence_interval => <confidence_interval>],
  [model_params => <json_string>]
)
```

## Arguments

Provide required arguments and, when needed, optional arguments.

### Required

- `model_name` (`STRING`): Model used to generate predictions. Supported values are `sfdc_ai__DefaultHoltWinters`, `sfdc_ai__DefaultRidgeRegression`, and `sfdc_ai__DefaultMoirai`.
- `input_table` (`TABLE`): Subquery that returns historical time series data. The subquery must include a timestamp column and one numeric forecast column.
- `timestamp_column` (`DESCRIPTOR(column_name data_type)`): Descriptor for the timestamp column in `input_table`. The column name and data type must match the subquery output.
- `forecast_columns` (`DESCRIPTOR(column_name data_type)`): Descriptor for the numeric column to forecast. The column name and data type must match the subquery output. Current models support one forecast column.

### Optional

- `start_timestamp` (`TIMESTAMPTZ`): Timestamp where the forecast starts. If omitted, forecasting starts at the first interval after the final historical timestamp.
- `frequency` (`STRING`): Forecast interval. If omitted, Data 360 infers the frequency from at least three regularly spaced timestamps.
- `end_timestamp` (`TIMESTAMPTZ`): Timestamp where forecasting stops. Specify this argument or `number_of_forecasts`, but not both.
- `number_of_forecasts` (`INTEGER`): Number of intervals to forecast, starting at `start_timestamp`. Specify this argument or `end_timestamp`, but not both.
- `confidence_interval` (`DOUBLE`): Confidence level for lower and upper prediction bounds. Specify a value greater than `0` and less than `1`. If omitted, the confidence level is `0.95`.
- `model_params` (`STRING`): JSON string containing model-specific parameters. If omitted, the model uses its default parameters.

### Frequency Values

Use one of these values for `frequency`:

`CALENDAR_DAY`, `WEEKLY`, `MONTHLY`, `MONTH_END`, `MONTH_START`, `QUARTERLY`, `QUARTER_START`, `QUARTER_START_FEB`, `QUARTER_START_MAR`, `QUARTER_END`, `QUARTER_END_JAN`, `QUARTER_END_FEB`, `YEARLY`, `YEAR_START`, `YEAR_END`, `HOURLY`, `MINUTELY`, `SECONDLY`, `MILLISECONDS`, `MICROSECONDS`, or `NANOSECONDS`.

### Model Parameters

Use `model_params` to override model defaults.

| Model                             | Supported Parameters                            |
| --------------------------------- | ----------------------------------------------- |
| `sfdc_ai__DefaultHoltWinters`     | `seasonal`, `trend`, `seasonality`              |
| `sfdc_ai__DefaultRidgeRegression` | `alpha`, `max_poly_order`, `freqs`              |
| `sfdc_ai__DefaultMoirai`          | `context_length`, `model_variant`, `model_size` |

## Returns

Returns one row for each predicted timestamp with these columns.

| Column                          | Type                           | Description             |
| ------------------------------- | ------------------------------ | ----------------------- |
| `timestamp`                     | Same as input timestamp column | Predicted timestamp.    |
| `<forecast_column>`             | Same as input forecast column  | Predicted value.        |
| `<forecast_column>_lower_bound` | `DOUBLE`                       | Lower prediction bound. |
| `<forecast_column>_upper_bound` | `DOUBLE`                       | Upper prediction bound. |

## Considerations

Review these requirements and limits before you forecast.

- The input subquery doesn't require an `ORDER BY` clause.
- Automatic frequency detection requires at least three regularly spaced timestamps. Model fitting can require additional historical data, depending on the model and its parameters.
- Each inference request supports up to 2,000 historical rows and 2,000 forecast points. The forecast-point limit also applies when you specify `end_timestamp`.
- Timestamp values can't be `NULL`. An entirely missing forecast series can't be forecast.
- Holt-Winters and Ridge Regression use linear interpolation to fill missing forecast values. The nearest observed value fills leading and trailing gaps. Moirai handles missing forecast values internally.

## Examples

Use this example to forecast a time series.

### Forecast Daily Sales

This example creates inline historical sales data and forecasts the next seven days with Holt-Winters.

```sql
WITH daily_sales AS (
  SELECT *
  FROM (
    VALUES
      (DATE '2026-01-01', CAST(120.00 AS DECIMAL(10, 2))),
      (DATE '2026-01-02', CAST(135.00 AS DECIMAL(10, 2))),
      (DATE '2026-01-03', CAST(128.00 AS DECIMAL(10, 2))),
      (DATE '2026-01-04', CAST(142.00 AS DECIMAL(10, 2))),
      (DATE '2026-01-05', CAST(150.00 AS DECIMAL(10, 2))),
      (DATE '2026-01-06', CAST(147.00 AS DECIMAL(10, 2))),
      (DATE '2026-01-07', CAST(155.00 AS DECIMAL(10, 2))),
      (DATE '2026-01-08', CAST(162.00 AS DECIMAL(10, 2))),
      (DATE '2026-01-09', CAST(158.00 AS DECIMAL(10, 2))),
      (DATE '2026-01-10', CAST(171.00 AS DECIMAL(10, 2))),
      (DATE '2026-01-11', CAST(176.00 AS DECIMAL(10, 2))),
      (DATE '2026-01-12', CAST(169.00 AS DECIMAL(10, 2))),
      (DATE '2026-01-13', CAST(182.00 AS DECIMAL(10, 2))),
      (DATE '2026-01-14', CAST(188.00 AS DECIMAL(10, 2)))
  ) AS source_data("sale_date", "daily_sales")
)
SELECT *
FROM forecast(
  model_name => 'sfdc_ai__DefaultHoltWinters',
  input_table => TABLE(
    SELECT "sale_date", "daily_sales"
    FROM daily_sales
  ),
  frequency => 'CALENDAR_DAY',
  number_of_forecasts => 7,
  timestamp_column => DESCRIPTOR("sale_date" date),
  forecast_columns => DESCRIPTOR("daily_sales" decimal(10, 2)),
  confidence_interval => 0.95,
  model_params => '{"seasonality": 7}'
) AS forecast_result;
```

| timestamp | daily_sales | daily_sales_lower_bound | daily_sales_upper_bound |
| :-------- | ----------: | ----------------------: | ----------------------: |
| 2026-01-15 | 191.50 | 180.20 | 202.80 |
| 2026-01-16 | 196.75 | 183.10 | 210.40 |

## Related Documentation

For more information, see these resources.

- [Set Returning Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/set-returning-functions.md)
- [Date/Time Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/datatype/datetime.md)
- [Numeric Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/datatype/numeric.md)
- [Forecasting Models](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_model_forecast.htm&type=5)
