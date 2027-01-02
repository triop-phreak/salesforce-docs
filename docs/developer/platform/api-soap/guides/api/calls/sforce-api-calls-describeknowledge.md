---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9550a68339f99788ad81ce2891b3b00afbe19cbc1046ddeea69661d3be2f727f
title: describeKnowledge()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describeknowledge.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeknowledge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef97721b5be7349b8e77fb66b0acf665af516bb464c84b6c29aedb212048b812
products:
  - Salesforce Platform
---

# `describeKnowledge()`

Retrieves the Knowledge language settings in the organization.

## Syntax

```nolang
KnowledgeSettings result = _connection.describeKnowledgeSettings();
```

## Usage

Use this call to describe the existing Knowledge language settings, including the default Knowledge language, supported languages, and a list of Knowledge language information. You can also use KnowledgeSettings in the Metadata API to obtain similar information.

## Sample Code—Java

This sample shows how to retrieve the Knowledge language settings. It returns the default Knowledge language, a list of Knowledge supported language, including the language code and whether it’s an active Knowledge language.



```codesegment
public void describeKnowledgeSettingsSample() {
try {

// Make the describe call for KnowledgeSettings
KnowledgeSettings result = connection.describeKnowledgeSettings();

// Get the properties of KnowledgeSettings
System.out.println("Knowledge default language: " + result.getDefaultLanguage());
for (KnowledgeLanguageItem lang : result.getLanguages()) {
System.out.println("Language: " + lang.getName());
System.out.println("Active: " + lang.isActive());
}
} catch (ConnectionException ex) {
ex.printStackTrace();
}
}
```

## Sample Code—C

This sample shows how to retrieve the Knowledge language settings. It returns the default Knowledge language, a list of Knowledge supported language, including the language code and whether it’s an active Knowledge language.



```codesegment
public void describeKnowledgeSettingsSample() {
try {

// Make the describe call for KnowledgeSettings
KnowledgeSettings result = connection.describeKnowledgeSettings();

// Get the properties of KnowledgeSettings
Console.WriteLine("Knowledge default language: " + result.getDefaultLanguage());
for (KnowledgeLanguageItem lang : result.getLanguages()) {
Console.WriteLine("Language: " + lang.getName());
Console.WriteLine("Active: " + lang.isActive());
}
} catch (SoapException ex) {
ex.printStackTrace();
}
}
```

## Response

KnowledgeSettings
