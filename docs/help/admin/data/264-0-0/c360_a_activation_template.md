---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa9c585c4d1279f970ade6c67a2059de99c3679ebca9c1f3a3d4486cac0970f1
title: Standardize Activations by Using Activation Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activation_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activation_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea224b7638e04ddc95a406f935e460ac4b1c8933acbbb8314b3bb478c20a92ba
description: Use activation templates to define and save reusable activation configurations. These configurations include settings for contact point selection, source priority, filters, enrichment data, and membership filtering. Use these templates to create activations with consistent, predefined settings across all supported activation platforms.
products:
  - Data 360
release: "264"
---
# Standardize Activations by Using Activation Templates

Use activation templates to define and save reusable activation configurations. These configurations include settings for contact point selection, source priority, filters, enrichment data, and membership filtering. Use these templates to create activations with consistent, predefined settings across all supported activation platforms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

Activation features such as contact point and membership filtering, source priority, and enrichment data have made creating activations more complex. Teams often reuse the same filtering, priority, and enrichment logic across many campaigns, especially for consent compliance and contact point selection.

Activation templates solve this problem by letting you save common activation configurations once and then apply them when creating activations. Instead of configuring the activation logic from scratch each time, you select a template, and Data 360 prefills your activation with the template's stored settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Segment-triggered flows also use activation templates. The flow engine reads the template's stored logic to select the correct contact points for each individual in the segment.

## Benefits of Activation Templates

- Define contact-point-selection logic, enrichment data, and filters one time and reuse them across multiple activations.
- Apply source priority rules, contact point filters, and membership filters consistently without manual reconfiguration.
- Standardize consent and contact-point-filter configurations to meet regulatory requirements, such as GDPR.
- Use templates across diverse platforms, including Amazon S3, Marketing Cloud, AppExchange, and Ad Audiences partner destinations.
- Segment-triggered flows can use contact-point-selection logic, a feature that was exclusive to the activation UI.

## How Activation Templates Work

Activation templates are reusable configurations that store metadata such as contact point channels, source priority, enrichment data, and membership filtering logic.

Each template is associated with a specific data space and data model object (DMO), such as Individual or Unified Individual. The DMO and platform association determines which activations and flows can reference the template.

When you create an activation and select a template, Data 360 uses the template as a blueprint to prefill the activation's configuration. You can then review and edit the prefilled fields before saving. After you create an activation from a template, Data 360 removes the link. Subsequent changes to the template don't affect existing activations.

## Template Components

An activation template can include these configurations.

- Contact point channels: Preselected channels such as email, phone (SMS), WhatsApp, or Mobile App (MobilePush).
- Source priority: The evaluation order for contact point values when multiple values exist for the same channel. Each row in the source priority table represents a combination of source, source object, contact point type, and active status. Rows higher in the table take priority.
- Contact point filters: Filter criteria applied to contact point DMOs or consent DMOs to ensure only compliant, valid contact points are selected.
- Enrichment data: Direct attributes and related attributes to include in the activation output.
- Activation membership filtering: Criteria to filter which segment members are included in the activation.

For a Data Cloud Activation Target, you can include Mobile Push and save source priority rules. Reuse the template when you create an activation or in a segment-triggered flow.

## Supported Platforms

Activation templates support these activation platforms:

- Salesforce Marketing Cloud
- Data Cloud (Data Cloud Activation Target)
- Cloud storage platforms such as Amazon S3, Microsoft Azure, Google Cloud Platform (GCP), and SFTP
- External platforms such as Meta, Google Ads, LinkedIn, and DV360

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

To comply with GDPR consent regulations, a global company operating in Europe needs to ensure proper compliance across multiple activations to different platforms. The marketing operations manager creates an activation template named "GDPR Email Compliance" that includes:

- Email as the contact point channel
- A source priority configuration where a primary email from the Marketing Cloud source with a Lead source object is priority, followed by a primary email from Marketing Cloud with a Prospect source object, and then a business email from Amazon S3 as the lowest priority
- Contact point filters requiring explicit email opt-in consent
- Enrichment attributes for personalization

When a marketer creates a new activation to Marketing Cloud, they select the "GDPR Email Compliance" template. Data 360 prefills the activation with the template's contact point, source priority, filter, and enrichment configurations. The marketer reviews the prefilled settings, makes any campaign-specific adjustments, and saves the activation without manually re-creating the GDPR compliance logic.

- **[Create an Activation Template](https://help.salesforce.com/s/articleView?id=data.c360_a_create_activation_template.htm&release=264.0.0&type=5)**  
    Create an activation template to define reusable activation configuration logic, including channel selections, source priority, contact point filters, enrichment data, and membership filtering. Apply this configuration when creating new activations or reference it in segment-triggered flows. Templates are created based on the combination of DMO and the activation destination, which allows you to reuse the same template across all activation targets for a given destination.
- **[Use an Activation Template When Creating an Activation](https://help.salesforce.com/s/articleView?id=data.c360_a_use_activation_template.htm&release=264.0.0&type=5)**  
    Use an activation template when creating an activation to automatically fill in settings like contact points, source priority, filters, and enrichment data. You can then review and adjust these settings before saving your activation.

#### See Also

- [_Salesforce Help_: Create a Segment-Triggered Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_segment_triggered.htm&language=en_US)