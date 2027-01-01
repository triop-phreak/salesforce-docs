---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 122f74f0c0c4ce3df76c80ff246f2a516bc5b393a81cb68954e16fe66ee2f411
title: Considerations for Using Financial Account Management Standard Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_std_object_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_object_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eae9849ff27dbbbaaecb1e6b645b785c6b02c301cc0d22cf31ebd9c8cfd282c6
description: Keep these considerations in mind if you’re currently by using objects from the Financial Services Cloud managed package, and plan to use financial account and related standard objects. Plan ahead to make the transition easier for your user teams, partners, and clients.
products:
  - Financial Services
release: "264"
---
# Considerations for Using Financial Account Management Standard Objects

Keep these considerations in mind if you’re currently by using objects from the Financial Services Cloud managed package, and plan to use financial account and related standard objects. Plan ahead to make the transition easier for your user teams, partners, and clients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- Plan your metadata and data migration before you start by using the standard Financial Account and its related objects. To understand the object and field mapping between the managed package and standard objects, see [API name mapping](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_managed_pkg_to_std_object_mapping.htm&release=264.0.0&type=5 "Use the API name mapping between the managed package and standard objects to effectively use the objects without any confusion or discrepancies.") between the managed package and standard objects.
- Thoroughly review the documentation for the standard objects to understand the fields, picklists, and any other details.
- Consider the effort and complexity involved in customizing the objects to suit your business needs.
- When the Financial Account Management Standard Objects setting is turned on and you have the Financial Services Cloud managed package installed, both standard object and objects from the managed package are visible in your org. It's important to consistently use either the Financial Services Cloud managed package objects or the standard objects, and avoid mixing both when setting up the financial account and its related features.
- The Financial Account standard object doesn’t support record types. As an alternative, you can break up your financial account record details with Dynamic Forms. With Dynamic Forms, you can migrate the fields and sections from your page layout to individual components in Lightning App Builder.
- Prebuilt field validations aren’t shipped for the Financial Account and related standard objects. For example, the end date must be after the start date. Salesforce recommends you to add the field validations according to your business needs.
- For the Financial Account standard object, field encryption is supported only for the Name and Financial Account Number fields.
- When installing the CRM Analytics app, manually enable access to all fields. Even after assigning the FSC Analytics Integration permission set to the Analytics Integration User, some fields in standard objects remain restricted due to field-level security.
- Starting in Spring ’25, the auto-generated prefix for the financial account party record name is changed from FAR to FAP. To ensure continued functionality and accuracy of the records, review and update any object records, custom queries, Apex class queries, and report filters that currently use the FAR prefix to the new FAP prefix.
- The financial account object includes a standard product lookup field (ProductId), but this field doesn't expose a related list on the product record page. You can't add it from Related Lists on the product page layout, even though the field has a valid child relationship name. To display related financial accounts on a product record page, create a custom lookup field on the financial account object pointing to the product object, and then use that custom relationship for the related list.