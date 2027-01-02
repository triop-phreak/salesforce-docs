---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7a9798ce60c55a160121774c87d5e7b66fbd13f3e8bd2a22e5d09ee3e8cd75b
title: RestResource Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-annotation-rest-resource.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-rest-resource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4730a673859046b476ef8e43555b0240c57c01f584aa332c74535ce4d76bdcce
products:
  - Salesforce Platform
---

# RestResource Annotation

The `@RestResource` annotation is used at the class level and enables you to expose an Apex class as a REST resource.

Some considerations when using this annotation:

- The URL mapping is relative to `https://instance.salesforce.com/services/apexrest/`, where _instance_ is a placeholder value.
- The URL mapping can contain a wildcard (\*).
- The URL mapping is case-sensitive. For example, a URL mapping for `my_url` matches a REST resource containing `my_url` and not `My_Url`.
- To use this annotation, your Apex class must be defined as global.

## URL Guidelines

URL path mappings are as follows:

- The path must begin with a forward slash (/).
- The path can be up to 255 characters long.
- A wildcard (\*) that appears in a path must be preceded by a forward slash (/). Additionally, unless the wildcard is the last character in the path, it must be followed by a forward slash (/).

The rules for mapping URLs are:

- An exact match always wins.
- If no exact match is found, find all the patterns with wildcards that match, and then select the longest (by string length) of those.
- If no wildcard match is found, an HTTP response status code 404 is returned.

The URL for a namespaced class contains the namespace. For example, if your class is in namespace `abc` and the class is mapped to `your_url`, then the API URL is modified as follows: `https://instance.salesforce.com/services/apexrest/abc/your_url/`, where _instance_ is a placeholder value. In the case of a URL collision, the namespaced class is always used.
