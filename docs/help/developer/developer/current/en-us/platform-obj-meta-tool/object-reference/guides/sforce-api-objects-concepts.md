---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 926450b815b14f6333aee0c0b0619fcf67a2c48c557ec3bef2a0458441b2c4fe
title: Overview of Salesforce Objects and Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/guides/sforce-api-objects-concepts.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-concepts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db025af4b04bd1bf06f8b9780caf951c2a59aa93a81dceae0f295d67e67e2612
products:
  - Salesforce Platform
---

# Overview of Salesforce Objects and Fields

Salesforce objects and fields are analogous to database tables and the table columns. Objects and fields structure data. For example, the central object in the Salesforce data model represents accounts—companies and organizations involved with your business, such as customers, partners, and competitors.

The term “record” describes a particular occurrence of an object (such as a specific account like “IBM” or “United Airlines” that is represented by an Account object). A record is analogous to a row in a database table.

Objects already created for you by Salesforce are called standard objects. Objects that you create in your organization with the user interface or with the Metadata API are called custom objects. Objects you create that map to data stored outside your organization are called external objects.

While this document describes all of the objects available in the API, your applications work with only the objects that you are authorized to access. Programmatic access to objects is determined by the objects defined in your organization, your organization configuration, your user permissions and access settings (which are configured by your organization’s Salesforce admin), your data sharing model, and other factors related specifically to the object.

Most of the objects accessible through the API are read-write objects. However, there are a few objects that are read-only. This fact is noted in the description for the object.

For details about the data types and size restrictions for each object’s fields, see the [Salesforce Field Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.sfFieldRef.meta/sfFieldRef/salesforce_field_reference.htm).

**tip:** For detailed descriptions of standard objects and their standard fields, see [Standard Objects](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/sforce-api-objects-list.html) in the **Reference** tab.
