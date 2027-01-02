---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 47c951ae3108da263c5469a5074d4fef0d05c5472bc01d29d8914f492bfdbe2f
title: Application Testing
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/accelerators-home/application-testing.md
canonical_url: https://docs.mulesoft.com/accelerators-home/application-testing
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8cdc15ce0351f443edf550510873d57049eb1e6769ee3d657d9a1fa099fe2ade
description: MuleSoft Documentation Site
products:
  - Accelerators
latest: true
---
---
product: Accelerators
---

# Application Testing

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

All application projects include MUnit test suites, which provide basic unit test cases and
functional tests defined in a Postman collection.

## Postman Tests

For running the Postman collections you will need to download and install the latest Postman release
from [https://www.postman.com/downloads/](https://www.postman.com/downloads/). A Postman account is
required to launch and run tests.

Before importing the project collection into your Postman workspace you will need to set up an
environment specifically for running Accelerator test collections. In the
`accelerator-common-resources` project, there is a pre-defined environment file under the `testing`
folder. Import this file into Postman and update the variables to reflect your own settings.

## MUnit Tests

From the command line, running any Maven goal that includes the testing phase automatically executes
the MUnit tests. This includes the goals `test`, `package`, and `deploy`. To avoid running the MUnit
tests, specify either `-DskipMunitTests` or `-DskipTests` on the Maven command line (for example,
`mvn package -DskipTests`). Case matters when specifying the values.

## See Also

- [Getting Started](https://docs.mulesoft.com/accelerators-home/getting-started)

- [Build Environment](https://docs.mulesoft.com/accelerators-home/build-environment)

- [Application Deployment](https://docs.mulesoft.com/accelerators-home/application-deployment)

- [Additional Customizations](https://docs.mulesoft.com/accelerators-home/additional-customizations)

- [MuleSoft Accelerators](https://docs.mulesoft.com/accelerators-home/)
