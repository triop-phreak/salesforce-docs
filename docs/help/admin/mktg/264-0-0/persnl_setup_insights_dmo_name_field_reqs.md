---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e38def6ed4b6e65726cdd7d810763ddf577e4aee787f18629338155cfe557e0e
title: Calculated Insight DMO Name and Field Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_insights_dmo_name_field_reqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_insights_dmo_name_field_reqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e00b95dd1d9c3cb0da48094cea77ccb52e73c2bf28ec76119856b935f43e0ad6
description: How you name calculated insight DMOs and their field references depends on the data space that you configure them in. If you configure an insight in the default data space, prepend all DMO names and DMO fields with ssot__. If you’re configuring an insight in a non-default data space, prepend all DMO names and DMO fields with {prefix}__.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Calculated Insight DMO Name and Field Requirements

How you name calculated insight DMOs and their field references depends on the data space that you configure them in. If you configure an insight in the default data space, prepend all DMO names and DMO fields with ssot\_\_. If you’re configuring an insight in a non-default data space, prepend all DMO names and DMO fields with {prefix}\_\_.

In this example default data space, the Daily Personalization Uniques calculated insight has ssot\_\_ prepended to all DMO names and fields.

```
SELECT 
   DATE_ADD(ssot__PersonalizationLog__dlm.ssot__RequestDateTime__c,0) as RequestDate__c, 
   APPROX_COUNT_DISTINCT(ssot__PersonalizationLog__dlm.ssot__IndividualId__c) as NumUniqueIndividuals__c,    APPROX_COUNT_DISTINCT(ssot__PersonalizationLog__dlm.ssot__PersonalizationRequestId__c) as NumRequests__c,
   APPROX_COUNT_DISTINCT(ssot__PersonalizationLog__dlm.ssot__PersonalizationId__c) as NumPersonalizationRequests__c,
   APPROX_COUNT_DISTINCT(ssot__PersonalizationLog__dlm.ssot__ContentObjectAPIName__c) as NumUniqueRecordTypes__c,
   APPROX_COUNT_DISTINCT(ssot__PersonalizationLog__dlm.ssot__ContentObjectRecordId__c) as NumUniqueRecords__c
FROM
   ssot__PersonalizationLog__dlm
GROUP BY
   RequestDate__c
```

In this example non-default data space, the Daily Personalization Uniques calculated insight has {prefix}\_\_ prepended to all DMO names and DMO fields.

```
SELECT 
   DATE_ADD({prefix}_PersonalizationLog__dlm.RequestDateTime__c,0) as RequestDate__c, APPROX_COUNT_DISTINCT({prefix}_PersonalizationLog__dlm.IndividualId__c) as NumUniqueIndividuals__c, 
   APPROX_COUNT_DISTINCT({prefix}_PersonalizationLog__dlm.PersonalizationRequestId__c) as NumRequests__c,
   APPROX_COUNT_DISTINCT({prefix}_PersonalizationLog__dlm.PersonalizationId__c) as NumPersonalizationRequests__c,
   APPROX_COUNT_DISTINCT({prefix}_PersonalizationLog__dlm.ContentObjectAPIName__c) as NumUniqueRecordTypes__c,
   APPROX_COUNT_DISTINCT({prefix}_PersonalizationLog__dlm.ContentObjectRecordId__c) as NumUniqueRecords__c
FROM 
   {prefix}_PersonalizationLog__dlm
GROUP BY
   RequestDate__c
```