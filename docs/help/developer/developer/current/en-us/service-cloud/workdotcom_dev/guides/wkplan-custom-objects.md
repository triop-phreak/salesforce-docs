---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b02bdb7af19fd01e9b51a511f43ca2cac59a116b3567dfcaa215d5f79d9d8a73
title: Custom Objects Used by Workplace Strategy Planner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wkplan-custom-objects.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkplan-custom-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba9218e86fd9defabbff86f48636d67a0043e010a706276ff9a42c8181ad2c7e
products:
  - Work.com
---

# Custom Objects Used by Workplace Strategy Planner

The Workplace Strategy Planner managed package installs several custom objects that are required in addition to the standard objects Employee, Location, Crisis, and Address.

- **[wkplan\_\_CrisisMetric\_\_c](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkplan-sforce-api-objects-wkplan__crisismetric__c.md)**


    Stores quantitative and qualitative data that can be used to measure an aspect of a crisis. Crisis metrics are used to better understand the severity of a crisis, such as the COVID-19 pandemic. Use them to help decide how to manage individual workplace locations during the crisis. This object is installed as a part of the Workplace Strategy Planner managed package. This object is available in API version 50.0 and later.

- **[wkplan\_\_CrisisMetricThreshold\_\_c](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkplan-sforce-api-objects-wkplan__crisismetricthreshold__c.md)**


    Defines your organization's threshold values for every crisis metric. By default, Workplace Strategy Planner allows location opening and closing thresholds. The metric data value for each location is evaluated by the threshold values to determine its risk level and whether the location can be considered for either opening or closing. This object is installed as a part of the Workplace Strategy Planner managed package. This object is available in API version 50.0 and later.

- **[wkplan\_\_LocationAssessment\_\_c](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkplan-sforce-api-objects-wkplan__locationassessment__c.md)**


    Stores data for metrics used to evaluate location risk during a crisis, such as the COVID-19 pandemic, including hospital capacity and public guidelines for operating safely. This object is installed as a part of the Workplace Strategy Planner managed package. This object is available in API version 50.0 and later.
