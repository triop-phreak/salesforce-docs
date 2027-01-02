---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5f458fa59a8d9762edc5afb74e8583e7755b3d583bba9dc12c43c1ea8e5f199
title: isOrgPreferenceEnabled(orgId, orgPreference)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fschousehold/apex-fschousehold-fscplansandgoalsutil-isorgpreferenceenabled.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fschousehold-fscplansandgoalsutil-isorgpreferenceenabled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1976bf247f047b1e020fd1a9c0d337c481aba776565d60ae4710850d1b94523b
products:
  - Financial Services
---

# `isOrgPreferenceEnabled(orgId, orgPreference)`

This method accepts Org ID and Org Preference values and returns `true` if the preference or permission is enabled in the org.

## API Version

60.0

## Signature

`public static Boolean IsOrgPreferenceEnabled(String orgId, String orgPreference)`

## Parameters

- _orgId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The ID of the org.

- _orgPreference_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The name of the org preference or permission.

## Return Value

Type: Boolean

Returns `true` if the preference or permission is enabled in the org.

