---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e6779b308cf386a049fdf27f93ebd82e85b836e8daeda77aff4f02c20168fc4
title: Create a Mobile Personalization Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_mobile_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 955645c8e54cbbb9c43eb57732819082b9a6d90acfe2cbb742ef9da8506ffab9
description: Create a personalization experience to deliver personalized content to customers in your mobile app. An experience connects a personalization point, an experience template, and a content zone, and specifies where the content appears.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create a Mobile Personalization Experience

Create a personalization experience to deliver personalized content to customers in your mobile app. An experience connects a personalization point, an experience template, and a content zone, and specifies where the content appears.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29221e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29221e38 ">To create personalization experiences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29221e38 ">Personalization user</td>

          </tr>
        </tbody>
      </table>

For example, a personalization experience can show product recommendations in a content zone on a product screen as soon as the screen loads.

- The connector setup is complete, with components and content zones registered.
- At least one active mobile experience template exists. See [Create a Mobile Experience Template](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_template_create.htm&release=264.0.0&type=5 "Create an experience template to define how personalized content renders in your mobile app. A mobile template references a component registered in connector setup, which handles the native rendering. The template carries the content data the component displays.").

1. Open the personalization point that provides content for this experience.
2. In the experiences section, select **New**.
3. On the **Personalization Experience** step, enter the core details.
    
     
    | Field | Action |
    | --- | --- |
    | Personalization Point | Review the value. This comes from the personalization point where you started. |
    | Channel | Select the mobile channel. |
    | Connector | Select the mobile connector. |
    | Personalization Experience Name | Enter a name for this experience. |
    | Personalization Experience API Name | Accept the default or enter a custom API name. |
    | Description | (Optional) Enter a description to distinguish this experience from others on the same channel. |
4. Select **Next**.
5. On the **Experience Template** step, select a template.
    1. For **Experience Template**, select a template. The list shows templates that match this personalization point's content schema.
    2. Select **Next**.
6. On the **Personalization Experience Location** step, choose where the experience appears.
    
     
    | Field | Action |
    | --- | --- |
    | Display Method | Select **Mobile Content Zone**. |
    | Content Zone | Select a content zone. Only content zones that support the component used by your selected template are listed. |
7. Select **Next**.

The experience advances to the Preview and Publish step.

#### See Also

- [Preview a Mobile Personalization Experience with a QR Code](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_preview.htm&release=264.0.0&type=5 "Before you publish, preview a personalization experience in your mobile app by scanning a QR code. The QR code opens the experience directly in your app so you can confirm the rendering is correct.")
- [Publish a Mobile Personalization Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_publish.htm&release=264.0.0&type=5 "After confirming that an experience renders correctly in the preview, publish it to make it available to all customers in your mobile app.")