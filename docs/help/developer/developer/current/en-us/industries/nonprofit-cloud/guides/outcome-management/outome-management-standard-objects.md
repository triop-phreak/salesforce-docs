---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a72757e2c3bb00b6774635d64f6611d1341105c5b936fbd84b142bb27afd8a8
title: Outcome Management Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/outcome-management/outome-management-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/outome-management-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 603124e032056a8732ee31a034736393c810fbf5316be97504d1801dad511db5
products:
  - Nonprofit
---

# Outcome Management Standard Objects

The Outcome Management data model provides objects and fields to define, measure, and evaluate an organization’s outcome strategy.

- **[ImpactStrategy](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/object-reference/outcome-management-apis-impactstrategy.md)**

  Represents a high-level strategy to affect change in an individual, population, stakeholder, or the environment. This object is available in API version 59.0 and later.

- **[ImpactStrategyAssignment](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/object-reference/outcome-management-apis-impactstrategyassignment.md)**

  Represents the connection between the impact strategy and the outcome or other object related to the impact strategy. This object is available in API version 59.0 and later.

- **[IndicatorAssignment](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/object-reference/outcome-management-apis-indicatorassignment.md)**

  Represents the assignment of an indicator definition that's used to measure the performance of an outcome or a related activity. This object is available in API version 59.0 and later.

- **[IndicatorDefinition](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/object-reference/outcome-management-apis-indicatordefinition.md)**

  Represents information about the indicator assignment and the process of measuring and calculating the indicator results. This object is available in API version 59.0 and later.

- **[IndicatorPerformancePeriod](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/object-reference/outcome-management-apis-indicatorperformanceperiod.md)**

  Represents information about a specified time period including the frequency at which indicator results should be calculated and the baseline value of the indicator. This object is available in API version 59.0 and later.

- **[IndicatorResult](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/object-reference/outcome-management-apis-indicatorresult.md)**

  Represents the result of an indicator assignment for the specified time period that can be used to track the performance of the indicator. This object is available in API version 59.0 and later.

- **[Outcome](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/object-reference/outcome-management-apis-outcome.md)**

  Represents information about the expected change in participants that is driven by the organization's activity. This object is available in API version 59.0 and later.

- **[OutcomeActivity](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/object-reference/outcome-management-apis-outcomeactivity.md)**

  Represents a junction between Outcome and the object that's related to the activity undertaken by an organization to achieve that outcome. This object is available in API version 59.0 and later.

- **[TimePeriod](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/object-reference/outcome-management-apis-timeperiod.md)**

  Represents the time period that's used to calculate the indicator performance and result. This object is available in API version 59.0 and later.

- **[UnitOfMeasure](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-unitofmeasure.md)**

  Represents the unit of measures for care metrics and care observations. This object is available in API version 49.0 and later.
