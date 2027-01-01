---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf07475c81667c1b76f6e7a7a2e1606b874321dc9cc208a74edc6c58d1f0db10
title: Advanced Patient Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_advanced_patient_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_advanced_patient_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e0338381ba536353d429e724c01eae965912c257c1e0ff6c238e8210275c453
description: The Advanced Patient Card uses FlexCards from OmniStudio to deliver greater flexibility and ease of use. To show the card on patient accounts, add the HealthCloudPtCardPatientCard FlexCard component to your Account Layout page.
products:
  - Life Sciences
release: "264"
---
# Advanced Patient Card

The Advanced Patient Card uses FlexCards from OmniStudio to deliver greater flexibility and ease of use. To show the card on patient accounts, add the HealthCloudPtCardPatientCard FlexCard component to your Account Layout page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience with OmniStudio</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

The Advanced Patient Card retrieves data from standard and custom objects, as long as the object has a reference to the Account object and is supported by an OmniStudio Data Mapper. It can display up to three records for each object.

Modify the Lightning Record Page on the Account object to see the Advanced Patient Card in Life Sciences Cloud.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Advanced Patient Card and Patient Card are two different entities. Using Advanced Patient Card has no impact on Patient Card.

1. From Setup, in the Quick Find box, enter OmniStudio, select **OmniStudio Settings**, and then disable **Managed Package Runtime** if this setting is not already disabled.
2. Click the Object Manager tab, then click Account.
3. Click Lightning Record Pages.
4. Open the Account record page and click **Edit**.
5. From the Standard components, drag FlexCard to the left side of the page layout.
6. In the FlexCard properties, under FlexCard Name, select HealthCloudPtCardPatientCard.
7. Save the record page, and then activate the page if you have not previously activated it.