---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4e4dcca3ac1b8b00d5270b259dc03f507a3240525a7ea4517d9d09f2e9bb756
title: JSON Generator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/integration/apex-json-jsongenerator.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-json-jsongenerator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bb43409cfaaf79f6c97639a9123f086c7f33947007975bd03ca24ffaf6bcace
products:
  - Salesforce Platform
---

# JSON Generator

Using the `JSONGenerator` class methods, you can generate standard JSON-encoded content.

You can construct JSON content, element by element, using the standard JSON encoding. To do so, use the methods in the `JSONGenerator` class.

## JSONGenerator Sample

This example generates a JSON string in pretty print format by using the methods of the `JSONGenerator` class. The example first adds a number field and a string field, and then adds a field to contain an object field of a list of integers, which gets deserialized properly. Next, it adds the `A` object into the `Object A` field, which also gets deserialized.



```apex
public with sharing class JSONGeneratorSample{

    public with sharing class A {
        String str;

        public A(String s) { str = s; }
    }

    static void generateJSONContent() {
        // Create a JSONGenerator object.
        // Pass true to the constructor for pretty print formatting.
        JSONGenerator gen = JSON.createGenerator(true);

        // Create a list of integers to write to the JSON string.
        List<integer> intlist = new List<integer>();
        intlist.add(1);
        intlist.add(2);
        intlist.add(3);

        // Create an object to write to the JSON string.
        A x = new A('X');

        // Write data to the JSON string.
        gen.writeStartObject();
        gen.writeNumberField('abc', 1.21);
        gen.writeStringField('def', 'xyz');
        gen.writeFieldName('ghi');
        gen.writeStartObject();

        gen.writeObjectField('aaa', intlist);

        gen.writeEndObject();

        gen.writeFieldName('Object A');

        gen.writeObject(x);

        gen.writeEndObject();

        // Get the JSON string.
        String pretty = gen.getAsString();

        Assert.areEqual('''
{
  "abc" : 1.21,
  "def" : "xyz",
  "ghi" : {
    "aaa" : [ 1, 2, 3 ]
  },
  "Object A" : {
    "str" : "X"
  }
}''', pretty);
    }
}
```

**See Also**

- [_Apex Reference Guide_: JSONGenerator Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_JsonGenerator.htm)
