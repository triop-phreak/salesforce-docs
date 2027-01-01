---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91d03362b3b727bb9b59a5649539234a191c243202727895bfd3f104a66e6b1e
title: Send Email from an Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_send_email_from_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_send_email_from_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 368b7f974897d37391becda491773d1574335a8606e02d4348946c5b79b4b539
description: To send email from an Integration Procedure, use an Email Action. You can either specify all the email field values or use a Salesforce email template.
products:
  - Omnistudio
release: "264"
---
# Send Email from an Integration Procedure

To send email from an Integration Procedure, use an Email Action. You can either specify all the email field values or use a Salesforce email template.

- **[Create an Email Action Example with Specified Fields](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_email_action_example_with_specified_fields_52234.htm&release=264.0.0&type=5)**  
    In this example, an Integration Procedure accepts `email`, `ccemail`, `subject`, and `message` input parameters and uses them to compose and send an email.
- **[Create an Email Action with Template](https://help.salesforce.com/s/articleView?id=xcloud.os_create_email_action_with_template_52337.htm&release=264.0.0&type=5)**  
    An Integration Procedure uses an Email Template and includes the email that's sent in the recipient's Activities list. No Email Templates exist by default, so this example includes steps for creating one.