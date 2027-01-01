---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2610ebff09b652761e67aa614ed818a52437d68a933be6a987b19d956730bfde
title: Data Sources for Forms in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_form_data_sources.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_data_sources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 326f029ddbccf85bc7ad7a0ab86ad16ccf30c60df382d6dd4dedc0841d57a0b8
description: A data source represents a Salesforce object, which you can use with a form. It creates a bridge between a form field and a CRM object field so that you can save the captured form data in Salesforce records.
products:
  - Marketing
release: "264"
---
# Data Sources for Forms in Marketing Cloud Next

A data source represents a Salesforce object, which you can use with a form. It creates a bridge between a form field and a CRM object field so that you can save the captured form data in Salesforce records.

To access a data source, a form uses a data provider. A write data provider saves submissions to a data source, and one or more read data providers supply data from a data source to pre-fill fields and drive progressive profiling. The read and write data providers are independent, so a form can write to one data source and read from another.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

## Creating a Data Source

The Account, Contact, Lead, and Prospect objects are available to use as a data source for the write data provider. The form uses the Lead object by default for the write data provider. When you name your data source, enter up to 20 characters. You can use alphanumeric characters and underscores, but no spaces or consecutive underscores.

You can use only one data source object at a time for the write data provider. Changing the selected object can create discrepancies in data, so consider the impacts before changing the data source object. The write data provider respects field-level security (FLS), so a form saves only the fields that the [running user](https://help.salesforce.com/s/articleView?id=000386112&type=1&language=en_US) can edit.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example Kyle is editing a form that uses Contact as the data source object. He wants to add the Industry field, so he removes the Contact object and uses the Lead object instead. But when he tries to save the form, he gets an error. Because a form can’t contain fields from multiple objects, he needs to decide which fields to keep.

For now, he removes the Industry field, but he makes a note to talk to his admin about a custom Contact field that can serve the same purpose.

## Read Data Providers

A read data provider supplies data from a data source to pre-fill form fields and to evaluate progressive profiling rules. Read data providers don’t receive submitted data. A form can read from these data sources: a recipient data graph, a marketing object, or Prospect object (a profile extension of the unified individual). To reference non-recipient data, such as a product catalog, add a read-only lookup data provider. You can add up to two lookup data providers, with a maximum of one marketing object data provider and one recipient data graph. To add and manage read and write data providers, open the Data Sources tab and click **Manage Data Sources**.

## API Names and Fields

Not all field types are available to use with data source objects. If you update a custom field to use an unsupported field type, the form can no longer save captured data. Avoid changing field types, and remove unsupported fields from the form. You can include a data source field on your form only one time—don't add duplicates.

When you add a field that a read data provider supplies, the merge field is namespaced by its data source, such as `dataGraph.FirstName`, `prospect.Company`, or `myObject__mo.FieldName`. This namespacing keeps fields from different data sources distinct in the same form.

You can use these field types.

- Checkbox
- Date
- Date/Time
- Time
- Email
- Phone Number
- Number
- Picklist
- Text
- Text Area
- Text Area (Long)
- URL

The Number of Employees standard field in the Account, Lead, and Prospect objects isn't supported and doesn't appear in the Data Source Field List.

A field's API name is the unique ID used to map data source fields. If you edit a CRM field’s API name after using it in a form, any new data that’s submitted to that field isn’t saved.

When you start with a signup form campaign, the form and landing page are predefined with default API names that you can’t change. If it's necessary to control the API names, it's possible to create a form from your content workspace instead. If you choose this option, you must also manually connect the form to a flow and map related fields.

#### See Also

- [Create and Manage Forms in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_create.htm&release=264.0.0&type=5 "To capture user information, create a form and add it as a component on a landing page. Landing pages and forms are connected together with a campaign and flow. We recommend that you use a signup form campaign because it automatically creates and connects a form and flow for you.")
- [Using a Form with Landing Pages](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_lp_considerations.htm&release=264.0.0&type=5 "Landing pages can support campaign goals, such as customer awareness or lead generation. In Marketing Cloud Next, you can create a landing page with or without a form, depending on your needs. Each landing page can contain one form only.")