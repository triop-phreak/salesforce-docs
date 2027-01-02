---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7dc83bfc44ebb5f4e1ffacd4f914b8f74bf4b91cf496cfb4aa73ff8d29d3bd8
title: HttpGet Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes-annotation-http-get.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-http-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cb785f57bec50ff47c158e95e58815fbb57ebe23cb67ce78cb1e54db0ae9f1a
products:
  - Salesforce Platform
---

# HttpGet Annotation

The `@HttpGet` annotation is used at the method level and enables you to expose an Apex method as a REST resource. This method is called when an HTTP `GET` request is sent, and returns the specified resource.

These are some considerations when using this annotation:

- To use this annotation, your Apex method must be defined as global static.
- Methods annotated with `@HttpGet` are also called if the HTTP request uses the `HEAD` request method.
