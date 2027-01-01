---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33b8b5d4eee25815d68377fb1b0ac8ad32b6b80d0b732da2a50d7a5af37daa22
title: Email Action for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_email_action_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_email_action_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35863e9602d1ea18b3436e3ab031c2928c2c3d684fddd7facc81b222ccb84147
description: For the managed package runtime, an Email Action sends the specified email. You can either specify all the email field values or use a Salesforce email template.
products:
  - Omnistudio
release: "264"
---
# Email Action for Integration Procedures (Managed Package)

For the managed package runtime, an Email Action sends the specified email. You can either specify all the email field values or use a Salesforce email template.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- **[Email Action Properties for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_email_action_properties_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, these properties are unique to or function in a unique manner in Email Actions. An Email Action sends a specified email. You can specify all the email field values or use a Salesforce email template.
- **[Create an Email Action Example with Specified Fields (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_email_action_example_with_specified_fields.htm&release=264.0.0&type=5)**  
    For the managed package runtime, in this example, an Integration Procedure accepts `email`, `ccemail`, `subject`, and `message` input parameters and uses them to compose and send an email.
- **[Workflow for Email Action Example with Template (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_email_action_example_with_template.htm&release=264.0.0&type=5)**  
    For the managed package runtime, an Integration Procedure uses an Email Template and includes the sent email in the recipient's Activities list. No Email Templates exist by default, so this example includes steps for creating one.