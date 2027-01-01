---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e94807279c579ca3a4e6fb7aca1d6fff1109c4756662b512e01ccbe6d1e54e06
title: Activate an Audience with Contact Points and Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_omni_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_omni_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a125131e3a5fe4953d3b5b49c8ca06f24d32a9f4d63bbc0b1ab3536d96c24aa3
description: Cumulus activates an audience with contact points and attributes for their journey.
products:
  - Data 360
release: "264"
---
# Activate an Audience with Contact Points and Attributes

Cumulus activates an audience with contact points and attributes for their journey.

1. In Data 360, click the **Activations** tab.
2. From the list, select the **Omni-Channel Credit Limit Alert** segment.
3. Select **Marketing Cloud Engagement-Cumulus BU** as the activation target or the destination of the segment data.
4. Confirm activation membership on the Unified Individual profile and click **Continue**.
5. Select **Email** and **SMS** as the contact points for the campaign.
6. Confirm the email address, phone number paths, and source priority orders.
7. Click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Because multiple Individuals can relate to a Unified Individual, the Unified Individual can have more than one contact point for a given channel. Based on the source priority configuration, Data 360 selects a single contact point from the Unified Profile for both Email and SMS and then selects its corresponding email SubscriberKey. However, Data 360 doesn’t filter Individuals or contact points as part of activation. This action can bypass the consent or preference controls that your company has in place. Review Considerations and Best Practices for more information.
8. Click **Add Attributes**.
9. Add the MobilePush Key attribute from the direct attribute list.
10. Add other applicable attributes, and click **Save**.
    
    ![add attributes screen in data cloud](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/omnichannel_attributes_2.png)
11. Name the activation Omnichannel Credit Alert.
12. Click **Save**.

The resulting data extension contains all the required information to execute an Omni-Channel journey, including contact point addresses from various Individuals related to the given Unified Individual. The resulting data extension would look like this example.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" id="d56819e119"> Sourced from Unified Individual Profile of
              John Smith</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56819e121">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sourced from Unified Individual Profile of John Smith" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d56819e119 "><strong>Individual ID</strong></td>
            <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d56819e119 "><strong>EmailAddress</strong></td>
            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d56819e119 "><strong>FullName</strong></td>
            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d56819e119 "><strong>PhoneNumber</strong></td>
            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d56819e119 "><strong>Country</strong></td>
            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d56819e121 "><strong>MobilePushSubscriberKey</strong></td>
          </tr>
          <tr class="">
            <td data-label="Sourced from Unified Individual Profile of John Smith" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d56819e119 "> John.Smith.Email </td>
            <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d56819e119 "> john.smith@example.com </td>
            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d56819e119 "> John Smith</td>
            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d56819e119 ">555-123-1234</td>
            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d56819e119 ">United States</td>
            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d56819e121 ">John.Smith.MobilePush</td>
          </tr>
          <tr class="">
            <td data-label="Sourced from Unified Individual Profile of John Smith" class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d56819e119 "><strong>Selected from the Individual profile of
                John.Smith.Email</strong></td>
            <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d56819e119 "><strong>Selected from the Individual profile of
                John.Smith.SMS</strong></td>
            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d56819e121 "><strong>Selected from the Individual profile of John.Smith.MobilePush</strong></td>
          </tr>
          <tr class="">
            <td data-label="Sourced from Unified Individual Profile of John Smith" class="slds-cell-wrap" style="vertical-align:top;" headers="d56819e119 ">&nbsp;</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d56819e119 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56819e119 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56819e119 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56819e119 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56819e121 ">&nbsp;</td>
          </tr>
        </tbody>
      </table>