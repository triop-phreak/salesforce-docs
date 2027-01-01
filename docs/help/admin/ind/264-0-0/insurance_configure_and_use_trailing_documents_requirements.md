---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7196535e7f51ebe24649be1f93554fcf92efeb1fe8bb000ea4a42a02d09a325e
title: Configure and Use Trailing Documents Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_and_use_trailing_documents_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_and_use_trailing_documents_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4699000cce3c523cf7e8029efcf340bec08ad45ff89a1b4b892812aa0013d755
description: Enrich your org's data by giving Vlocity and Community users the ability to upload documents associated with government, insurance, and health plan objects. For example, let underwriters for property insurance upload required survey and inspection documentation. Let customers applying for life insurance upload required medical test results.
products:
  - Insurance
release: "264"
---
# Configure and Use Trailing Documents Requirements

Enrich your org's data by giving Vlocity and Community users the ability to upload documents associated with government, insurance, and health plan objects. For example, let underwriters for property insurance upload required survey and inspection documentation. Let customers applying for life insurance upload required medical test results.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d46491e36">
            <p style="margin-bottom:0;">Objects That Support Trailing Document
              Requirements</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Objects That Support Trailing Document Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d46491e36 ">
            <p style="margin-bottom:0;">
              Vlocity Government
            </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46491e36 ">
            <ul>
              <li>
                <p>Account</p>
              </li>

              <li>
                <p>Application</p>
              </li>

              <li>
                <p>Case</p>
              </li>

              <li>
                <p>Contact</p>
              </li>

              <li>
                <p>Contract</p>
              </li>

              <li>
                <p>Incident</p>
              </li>

              <li>
                <p>Program Enrollment</p>
              </li>

              <li>
                <p>Program Enrollment Member</p>
              </li>

              <li>
                <p>Program</p>
              </li>

              <li>
                <p>Service Plan</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects That Support Trailing Document Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d46491e36 ">
            <p style="margin-bottom:0;">
              Vlocity Insurance and Vlocity
              Health
            </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46491e36 ">
            <ul>
              <li>
                <p>Application</p>
              </li>

              <li>
                <p>Asset (policy)</p>
              </li>

              <li>
                <p>Case</p>
              </li>

              <li>
                <p>Claim</p>
              </li>

              <li>
                <p>Contract</p>
              </li>

              <li>
                <p>Quote</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip

You can extend support of trailing documents to any custom object by adding a custom lookup field to the Trailing Documents Placeholder Object.

You can create placeholders and categories for trailing documents for any of the supported objects. If you don’t set up categories, another administrator can create a default category name.

Trailing documents can be any format and up to 38 MB in size.

- [Customize the Trailing Documents Placeholder Object](https://help.salesforce.com/s/articleView?id=ind.insurance_customize_the_trailing_documents_placeholder_object_609037.htm&release=264.0.0&type=5 "Configure the Trailing Document Placeholder object to suit your business needs. The object has several custom fields and you can add more based on the types of information you track.")
    
    Configure the Trailing Document Placeholder object to suit your business needs. The object has several custom fields and you can add more based on the types of information you track.
- [Configure Support of Trailing Documents for Custom Objects](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_support_of_trailing_documents_for_custom_objects_609072.htm&release=264.0.0&type=5 "Give Vlocity and Community users the ability to upload documents associated with custom objects. In General Settings, add a custom setting corresponding to each object.")
    
    Give Vlocity and Community users the ability to upload documents associated with custom objects. In General Settings, add a custom setting corresponding to each object.
- [Create a Parent-Child Hierarchy for Trailing Documents](https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_parent_child_hierarchy_for_trailing_documents_609114.htm&release=264.0.0&type=5 "Organize documents associated with different objects within directories. To create the directories, use a custom formula field named UniqueField in the Trailing Document Placeholder object.")
    
    Organize documents associated with different objects within directories. To create the directories, use a custom formula field named UniqueField in the Trailing Document Placeholder object.
- [Add Trailing Documents Requirements to Pages](https://help.salesforce.com/s/articleView?id=ind.insurance_add_trailing_documents_requirements_to_pages_609123.htm&release=264.0.0&type=5 "To meet internal or external compliance requirements, configure an object page to require a trailing document.")
    
    To meet internal or external compliance requirements, configure an object page to require a trailing document.
- [Set Up Trailing Documents Requirements in Communities](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_trailing_documents_requirements_in_communities_609144.htm&release=264.0.0&type=5 "Increase customer engagement and speed up processing with trailing documents in Communities. Let customers and brokers upload supporting documents associated with objects such as quotes, policies, and claims.")
    
    Increase customer engagement and speed up processing with trailing documents in Communities. Let customers and brokers upload supporting documents associated with objects such as quotes, policies, and claims.

- **[Customize the Trailing Documents Placeholder Object](https://help.salesforce.com/s/articleView?id=ind.insurance_customize_the_trailing_documents_placeholder_object_609037.htm&release=264.0.0&type=5)**  
    Configure the Trailing Document Placeholder object to suit your business needs. The object has several custom fields and you can add more based on the types of information you track.
- **[Configure Support of Trailing Documents for Custom Objects](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_support_of_trailing_documents_for_custom_objects_609072.htm&release=264.0.0&type=5)**  
    Give Vlocity and Community users the ability to upload documents associated with custom objects. In General Settings, add a custom setting corresponding to each object.
- **[Create a Parent-Child Hierarchy for Trailing Documents](https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_parent_child_hierarchy_for_trailing_documents_609114.htm&release=264.0.0&type=5)**  
    Organize documents associated with different objects within directories. To create the directories, use a custom formula field named UniqueField in the Trailing Document Placeholder object.
- **[Add Trailing Documents Requirements to Pages](https://help.salesforce.com/s/articleView?id=ind.insurance_add_trailing_documents_requirements_to_pages_609123.htm&release=264.0.0&type=5)**  
    To meet internal or external compliance requirements, configure an object page to require a trailing document.
- **[Set Up Trailing Documents Requirements in Communities](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_trailing_documents_requirements_in_communities_609144.htm&release=264.0.0&type=5)**  
    Increase customer engagement and speed up processing with trailing documents in Communities. Let customers and brokers upload supporting documents associated with objects such as quotes, policies, and claims.