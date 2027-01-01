---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 77baf1312369e38d6302a1a8902d77181bf0533824f191701089d6d5df23711c
title: ConnectApi.FormInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_form.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_form.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c4f7fc3044a41ca609a1d4ce988c2a6cf57338fbff27c649ecbaad29d01cd06
description: Marketing integration form.
---
# ConnectApi.FormInput

Marketing integration form.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| formFieldsList | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​FormFieldInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_form_field.htm "Marketing integration form field.")\> | Fields for the marketing integration form. | Required | 53.0 |
| formName | String | Name of the marketing integration form. | Required | 53.0 |
| member​Identification​Code | String | The member identification code (MID) of the Marketing Cloud Engagement account associated with the form. | Required | 53.0 |