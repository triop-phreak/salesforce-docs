---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 835f4aa0c992d73be06715b00192287fc77db7400b7f7def1c379249931bac8b
title: Apex Email Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/invokingapex/apex-classes-email-inbound-what-is.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-email-inbound-what-is.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69d95e1d903c738edf4f436a798d65681dc78c1a46258b58e0c022516340a5d9
products:
  - Salesforce Platform
---

# Apex Email Service

You can use email services to process the contents, headers, and attachments of inbound email. For example, you can create an email service that automatically creates contact records based on contact information in messages.

You can associate each email service with one or more Salesforce-generated email addresses to which users can send messages for processing. To give multiple users access to a single email service, you can:

- Associate multiple Salesforce-generated email addresses with the email service and allocate those addresses to users.
- Associate a single Salesforce-generated email address with the email service, and write an Apex class that executes according to the user accessing the email service. For example, you can write an Apex class that identifies the user based on the user's email address and creates records on behalf of that user.

To use email services, from Setup, enter `Email Services` in the `Quick Find` box, then select **Email Services**.

- Click **New Email Service** to define a new email service.
- Select an existing email service to view its configuration, activate or deactivate it, and view or specify addresses for that email service.
- Click **Edit** to make changes to an existing email service.
- Click **Delete** to delete an email service.

  **note:** Before deleting email services, you must delete all associated email service addresses.

When defining email services, note the following:
