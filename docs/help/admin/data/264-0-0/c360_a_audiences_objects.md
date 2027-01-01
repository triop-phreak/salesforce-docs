---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b51ade55d48ab96ee7d032500d87a3cba2a5513e638dd3bd030855c22b53f242
title: Create a Data 360 Object from a Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_audiences_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_audiences_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82e81b1c71a7680a54cde9e11c80dcd60d5a41edf9477087e72e483ae77f9edd
description: Activations to the Data 360 activation target use segments and attributes to create objects. Each Data 360 org can have one Data 360 activation target, and each activation target can have multiple objects. The same object can be selected for multiple segments.
products:
  - Data 360
release: "264"
---
# Create a Data 360 Object from a Segment

Activations to the Data 360 activation target use segments and attributes to create objects. Each Data 360 org can have one Data 360 activation target, and each activation target can have multiple objects. The same object can be selected for multiple segments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d202669e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202669e76 ">To create an object from a segment: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202669e76 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to the **Activations** tab.
2. Click **New**.
3. Select a segment.
4. Select a Data 360 activation target.
5. Select a data model object (DMO) from Activation Membership, and click **Continue**.
6. To create an object, add a name and API name and then click **Next**.
    
    You can also select an existing object.
7. Review the default attributes (segment ID, segment ID Name, and segment ID Last Processed).
8. To add attributes, click **Add Attributes**.
    1. Drag attributes onto the canvas, and click **Save**.
9. Click **Next**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)
    
    Important After the activation is created, attributes can’t be changed.
10. Name your activation and click **Save**.

View all Data 360 objects in **Data Model** or **Data Explorer**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Users aren’t removed from a curated DMO, even if they no longer meet the segment filter criteria.