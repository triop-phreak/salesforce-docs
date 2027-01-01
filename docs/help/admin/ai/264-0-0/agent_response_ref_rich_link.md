---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cf177459427745f2503d58b8a60d9a7bb3727f42782d6cf7c8c4c3c0420d190
title: "Adaptive Response Format: Rich Link Response"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_response_ref_rich_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_response_ref_rich_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6382d71d0ae0442a4d4fa2ce67afa0f0dc92fa49d94b81e5cd4115d7c1d9d892
description: A rich link response is a web page link with a title and image. Currently, rich link response is available for Agentforce Service Agent only.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Adaptive Response Format: Rich Link Response

A rich link response is a web page link with a title and image. Currently, rich link response is available for Agentforce Service Agent only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

## Adaptive Response Format Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Mapped messaging component</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Enhanced link</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;"> Supported channels</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p>For supported channels, see channels associated with the <a href="https://help.salesforce.com/s/articleView?id=ai.agent_surfaces_ref.htm&amp;release=264.0.0&amp;type=5" title="Each connection gives your agent context about specific channels.">Messaging
                  connection</a>.</p>
              <p style="margin-bottom:0;">Rich
                choice responses appear as rich content in Omni Supervisor.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations

- You can’t customize the mapped messaging component in Messaging Component Builder.
- Rich link response supports these messaging component formats:
    - Media for enhanced Facebook Messenger channels
    - Rich link for Enhanced Chat V1, enhanced Apple Messages for Business, and enhanced LINE channels
    - Text for all supported channels
- Rich link response supports PNG, JPEG, and JPG image formats.
    - Enhanced Apple Messages for Business channels only support PNG files up to 200KB.
- A rich link response can have one image and URL only. To include multiple images and URLs in responses, use [Adaptive Response Format: Rich Choice Response](https://help.salesforce.com/s/articleView?id=ai.agent_response_ref_rich_choice.htm&release=264.0.0&type=5 "A rich choice response is a question with a list of records specific to the end-user. Currently, rich choice response is available for Agentforce Service Agent only.").
- To prevent disruptions in performance, include the MIME type with each image or include an image URL with a .jpg, .jpeg, or .png file extension. If you don’t include the MIME type or a URL with a supported file extension, the image MIME type defaults to image/jpeg.
- To use rich link response with a [custom client deployment that uses the Enhanced Chat REST API](https://help.salesforce.com/s/articleView?id=service.miaw_deployment_custom.htm&language=en_US), the client must support the Text, Rich Link, and Media messaging component formats.

To use the rich link responses in agent responses, create a custom agent action that returns the required information. For a sample reference action, see the example Apex class.

Link URL

URL of the website.

Link Title

Text to display with the URL.

Link Image URL

Publicly accessible URL of the image. As a best practice, include the image file extensionin the URL. For example, www.example.com/image.jpg.

Link Image MIME Type

Optional. MIME Type of the image. For example, image/jpeg.

Description Text

Optional. Text sent immediately before the rich link. For example, 'Great choice! This item was created with the most incredible materials. Learn more about this item.'

This Apex class retrieves item details based on a list of item names. It returns a list of objects, each containing an item name, URL, title, image URL, and MIME type.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_example.png)

Example

```java
public class GetItemDetailsInvocable {

    // Represents input for getItemDetails.
    public class ItemDetailRequest {
    @InvocableVariable(label='Item Name' description='The name of the item' required=true)
        public String itemName;
    }

    // Defines structure for output of getItemDetails.
    public class ItemDetail { 
        public String linkURL;
        public String linkTitle;
        public String linkImageURL;
        public String linkImageMimeType;
        public String descriptionText;
    }

    // Represents output of getItemDetails
    public class ItemDetailResponse {
    @InvocableVariable(label='Item Details' description='linkURL, linkTitle, Image linkURL, MIME Type, and description for a given item name' required=true)
        public List<ItemDetail> itemDetails;
        public ItemDetailResponse() {
            this.itemDetails = new List<ItemDetail>();
        }
    }

    @InvocableMethod(label='Get Item Details' description='Returns linkURL, linkTitle, image linkURL, MIME Type, and description for a given item name')
    public static List<ItemDetailResponse> getItemDetails(List<ItemDetailRequest> requests) {

        List<ItemDetailResponse> responses = new List<ItemDetailResponse>();

        for (ItemDetailRequest request : requests) {
            ItemDetailResponse response = new ItemDetailResponse();
            ItemDetail itemDetail = new ItemDetail();
            String itemName = request.itemName.toLowerCase();

            // Example item data.
            if (itemName.contains('item1')) {
                itemDetail.linkURL = 'https://www.example.com/item1';
                itemDetail.linkTitle = 'Item 1';
                itemDetail.linkImageURL = 'https://www.example.com/image1.jpg';
                itemDetail.linkImageMimeType = 'image/jpeg';
                itemDetail.descriptionText = 'This is an amazing item!'
            } else if (itemName.contains('item2')) {
                itemDetail.linkURL = 'https://www.example.com/item2';
                itemDetail.linkTitle = 'Item 2';
                itemDetail.linkImageURL = 'https://www.example.com/image2.png';
                itemDetail.linkImageMimeType = 'image/png';
                itemDetail.descriptionText = 'This is a great item!'
            } else if (itemName.contains('item3')) {
                itemDetail.linkURL = 'https://www.example.com/item3';
                itemDetail.linkTitle = 'Item 3';
                itemDetail.linkImageURL = 'https://www.example.com/image3.png';
                itemDetail.linkImageMimeType = 'image/png';
                itemDetail.descriptionText = 'This is a wonderful item!'
            } else {
                itemDetail.linkURL = 'https://www.example.com/default';
                itemDetail.linkTitle = 'Unknown Item';
                itemDetail.linkImageURL = 'https://www.example.com/default.jpg';
                itemDetail.linkImageMimeType = 'image/jpeg';
                itemDetail.descriptionText = 'This is an item!'
            }
            response.itemDetails.add(itemDetail);
            responses.add(response);
        }
        return responses;
    }
}
```

- **[Example: Send a Rich Link Response to a Customer With a Flow](https://help.salesforce.com/s/articleView?id=ai.agent_response_recipe_rich_link_flow.htm&release=264.0.0&type=5)**  
    In this example, you send links and images associated with menus using an autolaunched flow and rich link response.

#### See Also

- [Messaging Component Types and Formats](https://help.salesforce.com/s/articleView?id=service.messaging_component_formats.htm&language=en_US)
- [Create a Custom Agent Action in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&release=264.0.0&type=5 "With custom actions, you can extend your agent with Salesforce functionality so that it’s ready to assist users with tasks specific to your business. Build custom actions using Apex, flows, prompt templates, and API integrations.")