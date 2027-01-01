---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef02c9e367bd0be02bf91a6a6345dedc9a7e5691f28c937ce6f3b62e998d2b33
title: Advanced Patient Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_patient_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_patient_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 349088f78c89c6c822e66f8e5f5f4194b2413545228e2327f06afe9fc379010d
description: The Advanced Patient Card uses Flexcards from Omnistudio to deliver greater flexibility and ease of use. To show the card on patient accounts, add the HealthCloudPtCardPatientCard Flexcard component to your Account Layout page.
products:
  - Health
release: "264"
---
# Advanced Patient Card

The Advanced Patient Card uses Flexcards from Omnistudio to deliver greater flexibility and ease of use. To show the card on patient accounts, add the HealthCloudPtCardPatientCard Flexcard component to your Account Layout page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience with Omnistudio</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions
                with Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

The Advanced Patient Card retrieves data from standard and custom objects, as long as the object has a reference to the Account object and is supported by an Omnistudio Data Mapper. It can display up to three records for each object.

Modify the Lightning Record Page on the Account object to see the Advanced Patient Card in Health Cloud.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Advanced Patient Card and Patient Card are two different entities. Using Advanced Patient Card has no impact on Patient Card.

1. From Setup, in the Quick Find box, enter Omnistudio, select **Omnistudio Settings**, and then disable **Managed Package Runtime** if this setting is not already disabled.
2. Click the Object Manager tab, then click Account.
3. Click Lightning Record Pages.
4. Open the Account record page and click **Edit**.
5. From the Standard components, drag Flexcard to the left side of the page layout.
6. In the Flexcard properties, under Flexcard Name, select HealthCloudPtCardPatientCard.
7. Save the record page, and then activate the page if you have not previously activated it.

#### See Also

- [Omnistudio for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_omnistudio.htm&release=264.0.0&type=5 "Use Omnistudio to create guided interactions and other rich user experiences without code. You can even create applications and workflows using data from Health Cloud and from external sources.")