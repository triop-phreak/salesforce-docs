---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6de6f52963efde7d94c57f273e35338de85e4d856f05c2cc98530b5c1d865c46
title: Services Import/Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 909ea310382aca336efdf33bb15f7e5edabe03661937f436a847b80c3e3807d3
description: The services.xsd schema file describes all web service profile and credential data. B2C Commerce encrypts credentials during a services export.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Services Import/Export in B2C Commerce

The services.xsd schema file describes all web service profile and credential data. B2C Commerce encrypts credentials during a services export.

Site export exports certain objects (including database objects and static files) and stores them in a single .zip file, which is available for download. You can upload the .zip file to another instance and import it there. Site import is possible only if there’s no custom site in the instance.

Credentials: credential configuration is partially exported.

_Granularity:_ all services.

## Business Manager Import Location

**Administration** | **Site Development** | **Site Import & Export**

**Administration** | **Operations** | **Import & Export** | **Services**

## Pipelets

ImportServices

ExportServices

_Granularity:_ selected objects.