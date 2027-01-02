---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0e8ed28966437e5720497681b4217505381f453766be3d7fa9c702396ba3797
title: Divisions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-large-data-volumes-bp/guides/cce/ldv-deployments/ldv-deployments-infrastructure-divisions.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-divisions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 466724c3bff0604cd9e1fc502cd97959ed7d07a075c8030eea895caf7df0e28c
products:
  - Salesforce Platform
---

# Divisions

*Divisions* are a means of partitioning the data of large deployments to reduce the number of records returned by queries and reports. For example, a deployment with many customer records might create divisions called `US`, `EMEA`, and `APAC` to separate the customers into smaller groups that are likely to have few interrelationships. Divisions are beneficial for organizations with large amounts of data. To use divisions, your organization must have over one million records in a single object and more than 35 licenses.

Salesforce provides special support for partitioning data by divisions, which you can enable by contacting Salesforce Customer Support.

