---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a7430e8d78833fb33d17eb4b6849d882e6a7354f1647c277c8de7a7555f58a7
title: Encoding Your Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/integration/apex-encoding.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-encoding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46ac54c16a527b0ccb6a31e97a9217f4bd5c36e9b55d227ed2238d2eb704dac7
products:
  - Salesforce Platform
---

# Encoding Your Data

You can encode and decode URLs and convert strings to hexadecimal format by using the methods provided by the `EncodingUtil` class.

This example shows how to URL encode a timestamp value in UTF-8 by calling `urlEncode`.



```apex
DateTime d = System.now();
String timestamp = ''+ d.year() + '-' +
    d.month() + '-' +
    d.day() + '\'T\'' +
    d.hour() + ':' +
    d.minute() + ':' +
    d.second() + '.' +
    d.millisecond() + '\'Z\'';
System.debug(timestamp);
String urlEncodedTimestamp = EncodingUtil.urlEncode(timestamp, 'UTF-8');
System.debug(urlEncodedTimestamp);
```

This next example shows how to use `convertToHex` to compute a client response for HTTP Digest Authentication (RFC2617). In this example, _myData_ is a placeholder value.



```apex
@IsTest
private with sharing class SampleTest {
    @IsTest
    static void testConvertToHex() {
        String myData = 'A Test String';
        Blob hash = Crypto.generateDigest('SHA1',Blob.valueOf(myData));
        String hexDigest = EncodingUtil.convertToHex(hash);
        System.debug(hexDigest);
    }
}
```

**See Also**

- [_Apex Reference Guide_: EncodingUtil Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_restful_encodingUtil.htm)
