---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6914395c5fe869903c31460f3322f5090c68a070f5c36d3a1dfc4d57b8add25f
title: Associate a Transform Plug-In with a Document Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_transform_plugin_associate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_associate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90bf1a1656112eb09e714246efa8308f76af4338a1d9b5f576e1525a6d6c29d4
description: Configure a document template to use a custom Apex transform plug-in during document generation. Document generation calls the transform plug-in automatically at run time.
products:
  - Salesforce Document Generation
release: "264"
---
# Associate a Transform Plug-In with a Document Template

Configure a document template to use a custom Apex transform plug-in during document generation. Document generation calls the transform plug-in automatically at run time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11004e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11004e73 ">To associate a transform plug-in with a template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11004e73 ">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Document Templates**.
2. Open the template that you want to apply the plug-in to.
    
    See [Create a Document Template by Using Context Service for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_create_doctemplate.htm&type=5&language=en_US).
3. For the token mapping method, select **Context Service**.
4. In Custom Class Name, enter the Apex class name in the document template record, or specify the class name by using the API.
5. (Optional) Select a context filter.
    
    See [Context Filters for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_context_filters.htm&release=264.0.0&type=5 "Document generation often pulls data from complex models that return more records than a document requires. To exclude irrelevant data, use filters to control which data the context service fetches before generating a document. When you add a filter to a template, document generation applies the filter every time a document is rendered.").
6. Save the template.

#### See Also

- [Context Service for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_docgen_one.htm&type=5&language=en_US)
- [Create a Document Template by Using Context Service for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_create_doctemplate.htm&type=5&language=en_US)
- [Context Filters](https://help.salesforce.com/s/articleView?id=ind.context_service_context_filters.htm&type=5&language=en_US)
- [Example Apex Classes for Transforming Token Data with Context Service](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_samples.htm&type=5&language=en_US)
- [Group Quote Line Items by Selling Model Apex Example for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_sample_one.htm&type=5&language=en_US)
- [Group Quote Line Items by Price Range Apex Example for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_sample_two.htm&type=5&language=en_US)
- [Build a Product Bundle Hierarchy from Token Data Apex Example for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_sample_three.htm&type=5&language=en_US)