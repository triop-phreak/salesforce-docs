---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 283af43e8694abdf09a79dba126025d05c8209f1787bf57d8aa4265315d8355a
title: regr_intercept()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/concept/bi-saql-fn-agg-ri.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-fn-agg-ri.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb45d43d91085b5d4e0e4bad3c3cda8021db2aae354c001bad53d313ffc02eb4
products:
  - CRM Analytics
---

# regr_intercept()

Uses two numerical fields to calculate a trend line, then returns the y-intercept value. Use this function to find out the likely value of _field_y_ when _field_x_ is zero.

```nolang
regr_intercept(field_y, field_x)
```

_field_y_ is a grouped dependent numeric expression and _field_x_ is a grouped independent numeric expression. `regr_intercept(field_y, field_x)` uses simple linear regression to calculate the trend line. The input fields (_field_y_, _field_x_) must contain at least two pairs of non-null values. This function works with simple grouped values but not with cogroups.

## Example - What Is the Likely Amount Won If the Number of Activities Is Zero?

Suppose that you have a dataset that includes the number of activities (such as meetings) and the won opportunity amount.

![Sample scatter plot.](https://developer.salesforce.com/media/bi_dev_guide_saql/bi_saql_fn_agg_regint.png)

What size of deal can you expect to win if you don't have any activities with an account? `regr_intercept` performs a linear analysis on your data then calculates the y-intercept (that is, the value of Amount Won when Number of Activities is zero).

```nolang
q = load "Data";
q = group q by all;

--trunc() truncates the result to two decimal places
q = foreach q generate trunc(regr_intercept('Amount', 'NumActivities'),2) as intercept;
```

The projected deal size with no activities is \$15.04 million dollars.

![Diagram showing y intercept of a regression line.](https://developer.salesforce.com/media/bi_dev_guide_saql/bi_saql_fn_agg_y_int.png)

**See Also**

- [regr_slope()](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-fn-agg-rs.md)
