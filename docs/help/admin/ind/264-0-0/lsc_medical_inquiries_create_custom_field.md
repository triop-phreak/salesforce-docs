---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c615a844bea0388b405ae57630e5d8a94c65b8d95c2d23ef725d262dca8b263b
title: Create a Custom Field for Medical Inquiries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_create_custom_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_custom_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ff77cffa0a4c75147d69d7810393d304ffc726a1574b97ca0ddb38c4586e14d
description: Set up a formula-derived custom field on the Inquiry object to capture your unique business data for medical inquiries. The field helps to achieve conditional display of action buttons based on the user profile or persona. This configuration promotes a seamless workflow by ensuring that sales representatives can only draft, sign, and submit medical inquiries whereas medical science liaisons can only assign and respond to the inquiries.
products:
  - Life Sciences
release: "264"
---
# Create a Custom Field for Medical Inquiries

Set up a formula-derived custom field on the Inquiry object to capture your unique business data for medical inquiries. The field helps to achieve conditional display of action buttons based on the user profile or persona. This configuration promotes a seamless workflow by ensuring that sales representatives can only draft, sign, and submit medical inquiries whereas medical science liaisons can only assign and respond to the inquiries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d175663e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175663e66 ">To create a custom field: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175663e66 ">
              <p>Life Sciences Commercial Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager, and select **Inquiry**.
2. Go to Fields & Relationships and click **New**.
3. Select **Formula** and click **Next**.
4. Enter a name for the field, such as IsCreatorOrResponder.
5. Select **Text** and click **Next**.
6. In the Simple formula section, [enter a formula](https://help.salesforce.com/s/articleView?id=platform.customize_formulas.htm&type=5&language=en_US) to assign text to the field based on the user profile.
    
    This example shows how to assign text for each profile.
    
    ```
    IF($Profile.Name = '<Enter the profile name of Medical Science Liaison>', '<Text1>', IF($Profile.Name = '<Enter the profile name of Sales representative>', '<Text2>', ''))
    ```
    
    You can replace “Medical Science Liaison” and “Sales Representative” for “Text1” and “Text2.”
7. Click **Next**.
8. [Complete the custom field setup](https://help.salesforce.com/s/articleView?id=platform.customize_formulas.htm&type=5&language=en_US) and save your changes.

#### See Also

- [_Salesforce Help_: Create and Submit a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_inquiry.htm&type=5&language=en_US)
- [_Salesforce Help_: Review and Respond to a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_respond_inquiry.htm&type=5&language=en_US)