---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f5c48038780f3b317a3b46c2d2117572b2986dbfa78edd4580d1eb0aceb72f3
title: Create the Integration Procedure that Invokes the Vlocity Scheduled Job (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_integration_procedure_that_invokes_the_vlocity_scheduled_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_that_invokes_the_vlocity_scheduled_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6daca6a3c49bf4010320ca4468fc2992ccc473be835c6c902430037081ccee7
description: For the managed package runtime, the fourth step in creating the Batch Action example is to create the Integration Procedure that invokes the Vlocity Scheduled Job.
products:
  - Omnistudio
release: "264"
---
# Create the Integration Procedure that Invokes the Vlocity Scheduled Job (Managed Package)

For the managed package runtime, the fourth step in creating the Batch Action example is to create the Integration Procedure that invokes the Vlocity Scheduled Job.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Vlocity Integration Procedures tab and click **New**.
2. Provide an **Integration Procedure Name**, a **Type**, and a **SubType**, and click **Save**.
3. Drag a Batch Action component into the Structure panel.
4. Set **Select Scheduled Job** to **Run DR Load**.
5. Set the **Input List Key** to `Contacts`.
6. Under Additional Input, click **Add Key/Value Pair**. Specify a **Key** of `AccountId` and a **Value** of `%AccountId%`.
7. Drag a Response Action component into the Structure panel below the Batch Action and check **Return Full Data JSON**.

What’s next: [Test the Integration Procedure that Invokes the Vlocity Scheduled Job (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_test_the_integration_procedure_that_invokes_the_vlocity_scheduled_job.htm&release=264.0.0&type=5 "For the managed package runtime, the fifth and final step in creating the Batch Action example is to test the Integration Procedure that invokes the Vlocity Scheduled Job.").