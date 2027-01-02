---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a74e112c7f39e06a4d7b18614d5f36c5de365b625c0a8f8df187dc45fef48ba2
title: Preparation Checklist for Composer
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/composer/ms_composer_checklist.md
canonical_url: https://docs.mulesoft.com/composer/ms_composer_checklist
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 835982f35175fa6c425fadb5dfe7e94f8beb2fa84cd7594cdf79c22958e73b39
description: MuleSoft Documentation Site
products:
  - Composer
latest: true
---
---
product: Composer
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

- [Mulesoft Composer: Overview](https://docs.mulesoft.com/composer/ms_composer_overview)

- [MuleSoft Composer: Getting Started](https://docs.mulesoft.com/composer/ms_composer_prerequisites)

- [Composer Connector Reference](https://docs.mulesoft.com/composer/ms_composer_reference)

- [Knowledge Articles](https://help.salesforce.com/s/)
