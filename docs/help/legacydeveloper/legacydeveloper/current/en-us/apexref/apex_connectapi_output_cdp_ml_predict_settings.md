---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7331a0cacfc7c929612df59b32dffe7f16b246a89b24d04665fe890f34b110eb
title: ConnectApi.CdpMlPredictSettings
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_ml_predict_settings.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_ml_predict_settings.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b8abfa77e91a87125910be1bda5f6cdaf6d7438e3dcfe66a7d7c0b869999deb
description: Prediction settings.
---
# ConnectApi.CdpMlPredictSettings

Prediction settings.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| aggregateFunctions | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String\> | List of aggregate functions. | 59.0 |
| maxPrescriptions | Integer | Maximum number of recommendations. The default value is \-1 (unlimited) and the allowed range is \-1 through 200. | 59.0 |
| maxTopFactors | Integer | Maximum number of top factors. The default value is 0 and the allowed range is 0 through 3. | 59.0 |
| prescriptionImpactPercentage | Integer | Impact percentage of prescriptions. The default value is 0 and the range of values is 0 through 100. | 59.0 |