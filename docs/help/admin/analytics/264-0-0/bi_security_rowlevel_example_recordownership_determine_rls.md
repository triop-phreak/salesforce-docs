---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37be1667525a371a6fdc685f43eae5ef5b1d3dd43a5a08ff8a708abe4f4b3e89
title: Determine Row-Level Security for Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_security_rowlevel_example_recordownership_determine_rls.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_security_rowlevel_example_recordownership_determine_rls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c930799b96c0e174dba94e2ead9cd09914d642058f15fdf3bd30c9286e2954f
description: Now it’s time to think about row-level security. How will you restrict access to each record in this dataset?
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Determine Row-Level Security for Dataset

Now it’s time to think about row-level security. How will you restrict access to each record in this dataset?

You decide to implement the following predicate on the dataset.

`'AccountOwner' == "$User.Name"`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note All predicate examples in this document escape the double quotes because it’s required when you enter the predicate in the Register transformation or metadata file.This predicate implements row-level security based on record ownership. Based on the predicate, CRM Analytics returns a sales target record when the user who submits the query on the dataset is the account owner.

Let’s take a deeper look into the predicate expression:

- AccountOwner refers to the dataset column that stores the full name of the account owner for each sales target.
- $User.Name refers to the Name column of the User object that stores the full name of each user. CRM Analytics performs a lookup to get the full name of the user who submits each query.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The lookup returns a match when the names in AccountOwner and $User.Name match exactly—they must have the same case.