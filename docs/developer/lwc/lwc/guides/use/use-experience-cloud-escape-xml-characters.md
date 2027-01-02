---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93d8c0480ef05fe4779945674dcfc35514cdab8e9e9c8598c9dbbdc656ef8cd1
title: Escape Special XML Characters in Default Values
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-experience-cloud-escape-xml-characters.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-escape-xml-characters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa29ea55721fe46fb0eee5278c2aa0328cfdcb999726ce0e5e506119ed9090b5
products:
  - Salesforce Platform
---
# Escape Special XML Characters in Default Values

The `default` attribute of a property type lets you set a value for the property before an end user has a chance to change the input. Setting the default value of a custom property type from the `js-meta.xml` file requires you to escape any special characters in that value.

It's standard practice in XML documents to ensure that special characters in a value don't affect the validity of the whole XML document. (This consideration generally doesn't apply to primitive types.) For properties that directly or indirectly reference a custom property type that's defined in its schema as `lightning__objectType`, `lightning__dateTimeType`, or `lightning__richTextType`, you may need to escape special characters in those values.

For example, if a component has a property tag that uses `lightning__richTextType`, this is how to specify any HTML or XML usage in the `default` attribute that you'd have to escape, such as "\<strong\>bold text\</strong\>."

```xml
<property name="richTextProperty" type="lightning__richTextType" default="&gt;&lt;strong&gt;bold text&lt;/strong&gt;" />
```

Similarly, if a component has a property type reference that uses the `lightning__objectType`, this is how to specify a default object value such as "{"state":"California", "city":"San Francisco"}".

```xml
<property name="addressProperty" type="c__addressType" default="{&quot;state&quot;:&quot;California&quot;,&quot;city&quot;:&quot;San Francisco&quot;}" />
```
