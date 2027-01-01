---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2d8f10baebe3e9614a58d33a5e0df3a5d66ccb41398d20b089a1d7502e78aa4
title: Add the Care Determinants Component to a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_component_care_determinants.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_component_care_determinants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d44268c89372e99a466c54e3efb97b36859addb30ed504ffc98fb12e974fb00
description: The Care Determinants Lightning component lets you associate barriers with an object like an account and configures how barriers and their details appear in the app.
products:
  - Health
release: "264"
---
# Add the Care Determinants Component to a Record Page

The Care Determinants Lightning component lets you associate barriers with an object like an account and configures how barriers and their details appear in the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Lightning App Builder, select the **Care Determinants** component and move it to an editable part of a case record page or an account record page.
2. In the property editor, configure the component’s properties. For Lookup Context, select the object that this component is related to. When you select **Account**, the lookup is to the account that’s associated with the barrier. When you select **Case**, the lookup is to the case that’s associated with the barrier.
3. For Barrier Header Label, enter the label text for the barrier component.
4. For Determinant Help Text, optionally replace the delivered field-level help text that users see when hovering over the Info icon next to the social determinant field.
5. For Show barrier publisher, select the field if you want users to create barriers. If the checkbox isn’t selected, only existing barriers appear without the option to add new ones.
6. For Hide addressed barriers, select the field to show only unaddressed or open barriers in the component.
7. Save your changes and activate the page if it's not already active.
8. From Object Manager in Setup, go to the Task object and create a record type named SocialDeterminant. Make the record type available to all profiles that use the component. This record type drives the Task page layout used in the Care Determinants component.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_example.png)

Example Sample Care Determinant component:

![Sample image of care determinant component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/health1_care_determinant_component_example.png)