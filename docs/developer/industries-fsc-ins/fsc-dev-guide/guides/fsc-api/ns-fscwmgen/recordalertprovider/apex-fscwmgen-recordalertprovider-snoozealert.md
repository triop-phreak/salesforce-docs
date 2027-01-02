---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ea4bb5e570e75cb4023d2f97ea3003df95a470d5abf3f8328957b8c77664f13
title: snoozeAlert(var1, var2)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fscwmgen/recordalertprovider/apex-fscwmgen-recordalertprovider-snoozealert.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fscwmgen-recordalertprovider-snoozealert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c67181f012a90a2efc2ff3618fdcb556bd434ed4d1b61d6e87728c50616d5d1
products:
  - Financial Services
---

# `snoozeAlert(var1, var2)`

Use this method to snooze the record alert.

## Signature

`public fscwmgen.RecordAlertInfo snoozeAlert(String var1, Datetime var2)`



## Parameters

- _var1_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Specify the action value as `Dismiss`.

- _var2_

    - : Type: [Datetime](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_datetime.htm)

      Specify the snooze date for the record alert to reappear after the specified time period.

## Return Value

Type: [fscwmgen.RecordAlertInfo](https://developer.salesforce.com/docs/industries/fsc-dev-guide/recordalertinfo/apex-class-fscwmgen-recordalertinfo.md)

