---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 168104d1d3a2e84bb6368728e582985fe868cccda4f41c5627cdd057f69a5e29
title: Add Filters to the Activation Membership
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activation_membership_filtering.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activation_membership_filtering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9430b199bdf56416728f97089bf12f2a14bfe20a32d8e371d6900d206e290bfa
description: Data 360 activation membership filters allows you to send more personalized communications by adding custom filters to the activation membership. Add filters to ensure that only the intended audiences are being targeted.
products:
  - Data 360
release: "264"
---
# Add Filters to the Activation Membership

Data 360 activation membership filters allows you to send more personalized communications by adding custom filters to the activation membership. Add filters to ensure that only the intended audiences are being targeted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d229360e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229360e71 ">To activate a segment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229360e71 ">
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
4. In Activation Membership, click **Add Filters**.
    
    1. Drag attributes from a DMO to create a filter for the activation membership.
    2. Click **Save**.
    3. Click **Continue**.
    
    In activation membership filtering, use shortcuts as filter attributes. Shortcuts are available only when their path is compatible with the current path for that DMO. The first selected path for a DMO becomes the active path, and shortcuts using a different path are disabled until you remove the conflicting path-driving attribute or shortcut.
    
    When you add a shortcut as a filter, the operator and value fields are blank by default. Select the operator and enter the filter value. Shortcuts count toward activation DMO limits in the same way as standard attributes, and count only once per DMO.
    
    For filters using related attributes, you can access a DMO up to two relationships from your activation membership, limited to a single path.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note
    
    - You can add currency attributes to your activation payload. The Record Currency field isn’t automatically included in the payload, but you can add it if necessary.
    - You can use currency attributes to sort related attributes. The ‌currency conversion is implicitly performed and the data is sorted accordingly.
5. Name your activation, and click **Done**.

- **[Activation Filter Operators](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_operators.htm&release=264.0.0&type=5)**  
    Use filter operators to refine the data payload sent to your activation targets. When defining activation filters, you can apply these operators to specific attributes to ensure only the most relevant data triggers an update in your downstream systems.

#### See Also

- [_Salesforce Help_: Contact Points and Source Priority Order](https://help.salesforce.com/s/articleView?id=data.c360_a_contact_points.htm&release=264.0.0&type=5 "Contact point selection determines which objects and fields are included in an activation and sent to an activation target. Use the source priority order to determine which contact point value is selected for the activation.")