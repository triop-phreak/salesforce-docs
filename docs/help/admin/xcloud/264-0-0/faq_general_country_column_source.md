---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d8ea17a7bd5ec482afea8057c9fc6833dce3680299ca2e043824ef8f609f85d
title: Where Does Data Import Wizard Obtain the Country for the Country Field?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/faq_general_country_column_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.faq_general_country_column_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2fc14324bbc5964bdb272e9846a666fd4a13b6ffe34178ccde5dc67dca0d7bb
description: The Country column is a mandatory field and if it is not provided in your comma-separated values (CSV) file, Data Import Wizard tries to derive it from other sources. This action avoids any insert issues when, for example, the CSV file has a State column but no Country column. For the value, Data Import Wizard checks to see if the Default Country/Territory is specified in the State and Country/Territory Picklists. If a country is selected from the picklist, then Data Import Wizard uses that value for the Country. If a country is not selected, then the country selected in Signup Country Code during the org sign-up is used.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Where Does Data Import Wizard Obtain the Country for the Country Field?

The Country column is a mandatory field and if it is not provided in your comma-separated values (CSV) file, Data Import Wizard tries to derive it from other sources. This action avoids any insert issues when, for example, the CSV file has a State column but no Country column. For the value, Data Import Wizard checks to see if the Default Country/Territory is specified in the State and Country/Territory Picklists. If a country is selected from the picklist, then Data Import Wizard uses that value for the Country. If a country is not selected, then the country selected in Signup Country Code during the org sign-up is used.