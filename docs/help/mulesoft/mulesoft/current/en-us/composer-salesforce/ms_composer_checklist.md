---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a85b6a03545722ef767c6daad75bdee5d01838f38b0364f2366b7134d4a207f9
title: Preparation Checklist for Composer
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/composer-salesforce/ms_composer_checklist.md
canonical_url: https://docs.mulesoft.com/composer-salesforce/ms_composer_checklist
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e6e5094e4db531f333db2755b6161a3b472309613b54a9d44abd8f5e1e57c4e4
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
---
product: Composer for Salesforce
---

# Preparation Checklist for Composer

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Before you build a flow, assemble the information you need:

- The username, password, and the URL where you send these credentials for every data source or data
  target. This user must have access to the data you plan to work with.

- The trigger for your flow: an event like "a Google Sheet row is updated when I add a new
  Salesforce contact," or a time period like "every fifteen minutes."

- An ordered list of all the steps and all the logic required to move and transform your data:

  - Which records, rows, or other data do you need to access?

  - What are you trying to do? For example:

    - Pull changes and copy them

    - Transform the structure or type of the data

    - Add information from one source to information in another

  - Will you filter out some records based on criteria such as "owned by," or "updated after"?

Of course, if you aren’t certain of some of this information, you can still use Composer. Flows, the
main building block of process automation, don’t start working until you activate them. You can
change them as you create them, so feel free to experiment.

## See Also

- [Mulesoft Composer for Salesforce: Overview](https://docs.mulesoft.com/composer-salesforce/ms_composer_overview)

- [MuleSoft Composer for Salesforce: Getting Started](https://docs.mulesoft.com/composer-salesforce/ms_composer_prerequisites)

- [Composer Connector Reference](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference)

- [Knowledge Articles](https://help.salesforce.com/s/)
