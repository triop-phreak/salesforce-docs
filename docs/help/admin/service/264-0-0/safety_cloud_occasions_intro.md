---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c64ba920845760e11b18a1e804cf20cdd1e1a1e055c435dbc452046117859b0
title: Set Up Events with Occasions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/safety_cloud_occasions_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.safety_cloud_occasions_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67c86f82411ce1269afcc657073d1669c41031ffbccc7cbb55862cfc2a58a234
description: Safety Cloud comes with an Occasion Object data model that allows you to create Health Verification configurations specific to an event.
products:
  - Salesforce Platform
release: "264"
---
# Set Up Events with Occasions

Safety Cloud comes with an Occasion Object data model that allows you to create Health Verification configurations specific to an event.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions</td></tr></tbody></table>

Workers are heading back to offices and businesses are holding in-person events again. However; viruses and variants are still around, new treatments and tests are being developed, and guidelines and recommendations change constantly and can vary by region.

To ensure the safety of workers and event attendees, you need a health verification process that is flexible, reliable, and verifiable.

With Safety Cloud Health Verification, you can:

- Create Health Verification forms that are relevant and specific to an Occasion and which present and collect the required criteria for participating in or attending the occasion.
- Set a window of time for access and QR code generation based on a comparative date-time analysis of the occasion date and a laboratory test date.
- Customize labels and add company logos or other images to your Health Verification form.
- Set up and define Occasion-specific email communications for employees and event attendees.

## Occasions and the Occasion Object

In Safety Cloud, events such as a company kickoff or remote employees returning to the workplace, are referred to as Occasions. Because health requirements can vary by Occasion, you need the flexibility to create occasion-specific health verifications. With the Safety Cloud Occasion Object data model, you can run and manage Health Verifications for each Occasion simultaneously from a single org.

In Safety Cloud, Health Verification configurations consist of an Occasion object and its child objects.

The child objects include the configuration settings that control various aspects of Health Verification for the Occasion. Aspects such as the layout of the Health Verification form, criteria for generating QR codes to access an event, and email communications with event attendees.

![Diagram of Safety Cloud Occasion Object Data Model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-vaccine_cloud-264-0-0-production-enus/efba81cf-4df2-478b-9074-4524c9b354ed/vaccine_cloud/images/safety_cloud_img_occasion_data_model.png)

To create Health Verification for an Occasion, you must configure the Occasion Object and its associated child objects, as explained in these Salesforce Help articles.

- **[Create an Occasion](https://help.salesforce.com/s/articleView?id=service.safety_cloud_occasion_object_setup.htm&release=264.0.0&type=5)**  
    Use the Occasion Object that comes with Safety Cloud to create Health Verification configurations specific to an event.
- **[Create an Occasion Setting](https://help.salesforce.com/s/articleView?id=service.safety_cloud_occasion_settings_setup.htm&release=264.0.0&type=5)**  
    Use Occasion Settings to specify the details of the Health Verification form and the Health Verification records that Safety Cloud creates when a user submits the form.
- **[Create Occasion Access Settings](https://help.salesforce.com/s/articleView?id=service.safety_cloud_occasion_access_settings.htm&release=264.0.0&type=5)**  
    Use Occasion Access Settings to specify the date range for which the QR code is valid. Also use it to specify the type of test or vaccination combinations required for generating a QR code URL and adding it to the Health Verification record.
- **[Set up a Digital Experience Site with the Health Verification Form](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_digital_ex_site_setup_hv.htm&release=264.0.0&type=5)**  
    The Safety Cloud Template package includes an LWC component that contains the Health Verification form. If you installed the Template Package, you must set up the Digital Experience to host the LWC component on an unauthenticated site so your users can access it.

#### See Also

- [Define the Send Definitions Configured in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_hv_define_send_defintions_mc.htm&release=264.0.0&type=5 "Use Occasion objects to define the send definitions for email notifications configured in Marketing Cloud Engagement. When the criteria you define in the send definitions are met, Engagement sends email notifications to users. The context of the email that Engagement sends depends on the criteria specified in the send definition, as defined by the Occasion objects.")