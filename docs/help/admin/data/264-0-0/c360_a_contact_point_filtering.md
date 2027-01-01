---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7447e5eb3a003388be119835bcb08806f09a2b6aa7ac76b491255f52ff69ae7c
title: Add Filters to Contact Points in Activation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_contact_point_filtering.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_contact_point_filtering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c30164f2ffed5fe4f4abe97b06415eff2cf45b469a917e2a62f3f8c1cdac859e
description: When activating a Data 360 segment, you can filter and sort contact points to ensure you are targeting the right audience on the right channel with the right permissions. This feature is essential for managing customer consent, preventing duplicate messages, and improving the personalization of your campaigns.
products:
  - Data 360
release: "264"
---
# Add Filters to Contact Points in Activation

When activating a Data 360 segment, you can filter and sort contact points to ensure you are targeting the right audience on the right channel with the right permissions. This feature is essential for managing customer consent, preventing duplicate messages, and improving the personalization of your campaigns.

### Required Editions

For example, if a customer has multiple email addresses, you can use these steps to ensure you only send a marketing campaign to their primary personal email, and only if they have given you consent to do so.

Direct Mail, backed by the Contact Point Address DMO, appears with other contact points under Contact Point filters. Filtering for Direct Mail works the same way as filtering for other contact point channels.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d69423e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69423e78 ">To create an activation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69423e78 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Segments tab, select a segment.
2. In the Activations section of the segment record, click **New**.
    1. Select an activation target.
    2. Select a data model object (DMO) for your activation membership.
    3. Click **Continue**.
3. Select one or more contact point channels, and click **Continue**.
    
    Direct Mail is available as a contact point channel and can be combined with Email, SMS, and WhatsApp.
4. In Contact Points, click **Add Filters**.
    1. Drag attributes to create a filter for the contact point. Attributes are only available from the selected contact point DMO and consent DMOs.
        
        To manage consent, select attributes from the Contact Point Consent (L3) and Contact Point Subscription Consent (L4) DMO.
        
        Drag filter attributes from the **Shortcuts** tab or the **Attributes** tab. Shortcuts that you create in the segment builder are available in activation. For each DMO, the first selected path determines the active filter path. If a shortcut uses a path that conflicts with the active DMO path on the canvas, that shortcut is disabled until you remove the conflicting path-driving attribute or shortcut.
        
        When you add a shortcut as a filter, the operator and value are blank by default. Enter the operator and value before you save.
    2. Click **Save**.
    3. Under Contact Point, the value is 1 for Max. # of Attribute Values because only one value is sent for each contact point channel.
    4. For Sort By, select an attribute and an operator to organize your data.
    5. Click **Continue**.
5. Name your activation, and click **Done**.

#### See Also

- [_Salesforce Help_: Contact Points and Source Priority Order](https://help.salesforce.com/s/articleView?id=data.c360_a_contact_points.htm&release=264.0.0&type=5 "Contact point selection determines which objects and fields are included in an activation and sent to an activation target. Use the source priority order to determine which contact point value is selected for the activation.")