---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88e1205f6045a45cb7b0f49224f12880361252b138f13af005d3ab8b43220ba9
title: Salesforce Common Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/guides/object-behavior/sforce-api-concepts-common-objects.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-concepts-common-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5f1363b65dfb63732cd75fbe191095ecee76591b5487401688f5438e593a371
products:
  - Salesforce Platform
---

# Salesforce Common Objects

Common objects are available in any standard org for any cloud. They don’t require any special licensing.

**Optimized for:** ACID transactions

**Object types:** Original, Base, and Setup.

**Database storage:** Relational and transactional database that scales to millions of records

**Reference information:** _Object Reference for the Salesforce Platform_

**Documentation:** Documented in Salesforce Help by product

## Original Platform Objects

Original platform objects are sometimes called _hero_ or _legacy_ objects. They’re the oldest of the Salesforce objects.

**Objects:** Account, Contact, Lead, Opportunity

**Customizable:** Yes

**Cloud:** Common. These objects are available in any cloud that uses an org.

**Packaging:** Every form of packaging except data kits. See the Metadata Coverage Report.

**Object Examples:** [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm), [Contact](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contact.htm), [Lead](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_lead.htm), [Opportunity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunity.htm)

**Documentation:** [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dev_guide.htm), [Salesforce DX Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm)

**Reference:**[Object Reference for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm)

## Base Platform Objects

Base platform objects (BPOs) are the objects common to most Salesforce orgs that contain data.

**Object Examples:** [SocialPersona](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_socialpersona.htm?q=Person%20Account)

**Customizable:** Yes

**Cloud:** Common. These objects are available on any cloud that uses an org.

**Packaging:** Every form of packaging except data kits.

## Setup Platform Objects

Setup platform objects (SPOs) are the objects common to most Salesforce orgs that contain setup configuration information. Data about the platform is created using org Setup is stored in Setup platform objects.

**Object Examples:** [CompactLayout](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_compactlayout.htm), [CustomField](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_customfield.htm)

**Customizable:** Yes

**Cloud:** Common. These objects are available on any cloud that uses an org.

**Packaging:** The packaging available depends on the cloud, product, and feature that the objects are associated with.

## Custom Objects

You can create custom objects and define the schema for the object.

**Transaction type:** ACID

**Object type(s):** All custom objects are user defined, so they don’t have subtypes.

**Object suffix:** \_\_c

**Customizable:** N/A

**Cloud:** Common

**Packaging:** Depends on the object.

**Object Examples:** N/A

**Documentation:** [Manage Custom Objects](https://help.salesforce.com/s/articleView?id=platform.dev_objectedit.htm&type=5) in Salesforce Help.

**Reference:** N/A
