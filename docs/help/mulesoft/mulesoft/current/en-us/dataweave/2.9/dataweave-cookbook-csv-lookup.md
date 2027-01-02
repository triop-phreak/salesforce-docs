---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b1377c06d49f1d0ecd02898a0fe84ebd79dba5f72e61240d8bc91b3f5b266e5d
title: Look Up Data in a CSV File
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dataweave-cookbook-csv-lookup.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dataweave-cookbook-csv-lookup
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 87771761f50c4473f0209497dfb2f70364bc74d63add11a5d01abe1b17f07576
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.9"
latest: false
---
---
product: DataWeave
version: 2.9
---

# Look Up Data in a CSV File

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This DataWeave example uses `filter` with `map` to look up data in a CSV file and return a country
code for each calling code found within an input array of phone numbers.

The following JSON payload provides an array of phone numbers to the DataWeave script.

```JSON
[
   "54-112724555",
   "1-6298765432"
]
```

The value of the Mule variable `country_codes` is a CSV file that maps calling codes to country
codes.

```CSV
CALLING_CODE,COUNTRY_CODE
1,US
7,RU
54,AR
20,EG
32,BE
33,FR
505,NI
506,CR
1876,JM
1905,CA
1939,PR
262262,RE
262269,YT
.,.
.,.
```

The following DataWeave script reads each phone number in the payload and uses the `filter` function
to search for the calling code within the Mule variable `country_code` that matches the calling code
in the phone number. Then the `map` function gets the country code that corresponds to the calling
code and returns the results to an array of JSON objects.

DataWeave Script:

```dataweave
%dw 2.0
output application/json

fun lookupCountryCode(phoneNumber: String): String = do {
    var callingCode = (phoneNumber splitBy("-"))[0]
    ---
    (vars.country_code filter ((item, index) -> item.CALLING_CODE == callingCode) map ((item, index) -> item.COUNTRY_CODE))[0]
}
---
payload map ((item, index) -> { phone: item, countryCode: lookupCountryCode(item)})
```

Sample Output (JSON):

```JSON
[
  {
    "phone": "54-112724555",
    "countryCode": "AR"
  },
  {
    "phone": "1-6298765432",
    "countryCode": "US"
  }
]
```

## See Also

- [Supported Data Formats](https://docs.mulesoft.com/dataweave/2.9/dataweave-formats)
