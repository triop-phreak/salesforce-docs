---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b423615b2d899de06cd6c0d7345e528cdeb527395961372a050b6b4ba2b28f4c
title: Add People to a Household
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/add_household_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.add_household_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cc8a9629da020781be249f370c6e25f3887a7c9265f8e220b322235fe25af9b
description: Add people to a household so that you have an accurate picture of the family and other caregivers living with the person you’re managing.
products:
  - Health
release: "264"
---
# Add People to a Household

Add people to a household so that you have an accurate picture of the family and other caregivers living with the person you’re managing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121069e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121069e69 ">To edit household membership:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121069e69 ">Health Cloud Standard</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If you can’t add someone to more than one household, ask your Salesforce admin to enable the multiple relationship groups custom setting.

1. From within a person’s household, select **Add Member**.
2. Don’t edit the household’s name in the Account field.
3. For Contact, select the name of the contact you’re adding to the household.
    
    If you don’t see the contact’s name, you can add it. In Salesforce Classic, click **New** on the Lookup page. In Lightning Experience, click **New Contact**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If your org enabled Person Accounts, go to the Account tab, and click **New**. To create the contact’s account, choose the Person Account record type.
4. Select the member’s role in the household.
5. Make the record active, and save your work.