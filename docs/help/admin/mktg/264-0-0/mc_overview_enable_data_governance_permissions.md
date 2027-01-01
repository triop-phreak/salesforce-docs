---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae34224ed1fe359faa621fe5c1f7cbf1d869037a756d1c993bdadccade1128bb
title: Enable Data Governance Permissions for Marketing Cloud Engagement Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_enable_data_governance_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_enable_data_governance_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06b2a97b1c3791820917bdf3f41e6311264ff8f01ad9784d1022343f584f53c7
description: To use Data 360 Data Governance features for Marketing Cloud Engagement, you need to grant access to the impacted objects according to an access policy.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Enable Data Governance Permissions for Marketing Cloud Engagement Objects

To use Data 360 Data Governance features for Marketing Cloud Engagement, you need to grant access to the impacted objects according to an access policy.

You can use attribute-based access control (ABAC) or role-based access control (RBAC), giving you more granular control over your users' access to data. To assign these objects to an available policy, [grant access to Data 360 objects](http://sfdc.co/dc-objects).

## Associated Data 360 Objects

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Marketing Cloud Engagement appends the Enterprise ID (EID) or Member ID (MID) to stream names.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38175e66">Object Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38175e69">Associated Bundle</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38175e72">Name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" rowspan="51" style="vertical-align:top;" headers="d38175e66 ">Data Lake Objects (DLOs)</td>

            <td data-label="Associated Bundle" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d38175e69 ">Common bundle across channels</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Campaign</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Einstein Email Scores</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Journey</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Journey Activity </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Journey Activity Run</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 "> SFMC Subscriber</td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e69 ">Selectable outside of channels</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Subscriber BU Mapping</td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" rowspan="14" style="vertical-align:top;" headers="d38175e69 ">MCE Email Bundle</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Contact Point Email </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC EES Email Snapshot </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Einstein Email Scores</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Email Bulk Message </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Email Complaint </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Email Engagement Bounce </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Email Engagement Click </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Email Engagement Not Sent </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Email Engagement Open </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Email Publication </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Email Engagement Send </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Email Template </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Email Unsubscribe </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Ent Profile Attribute</td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e69 ">MCE Mobile Connect Bundle</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Contact Point Phone &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e69 ">MCE Mobile Connect Bundle 1.0</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Message Engagement Event &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d38175e69 ">MCE Mobile Connect Bundle 2.0</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC SMS Bulk Message &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC SMS Delivery Receipts &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC SMS Inbound Message &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 "> SFMC SMS Inbound Rsp Click &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 "> SFMC SMS Outbound Click &lt;MID&gt; </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC SMS Outbound Message &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC SMS Subscription &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC SMS Template &lt;MID&gt; </td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d38175e69 ">MCE Mobile Push Bundle</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Contact Point App &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Einstein Push Scores &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC EES Push Snapshot &lt;MID&gt; </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Push Template &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d38175e69 ">MCE Mobile Push Bundle 1.0</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Push Engagement Event &lt;MID&gt; </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Push Undeliver Event &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d38175e69 ">MCE Mobile Push Bundle 2.0</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Push Application Cache &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Push Bulk Message &lt;MID&gt; </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Push Display &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Push Fence Entry &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Push Fence Exit &lt;MID&gt; </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Push Message Tracking Supplemental &lt;MID&gt; </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Push Open &lt;MID&gt; </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Push Tracking &lt;MID&gt; </td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d38175e69 ">MCE WhatsApp Bundle</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC Contact Point WhatsApp &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 "> SFMC WhatsApp Bulk Message &lt;EID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC WhatsApp Message Template &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC WhatsApp MO Event &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 "> SFMC WhatsApp Send Event &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SFMC WhatsApp Tracking Event &lt;MID&gt;</td>

          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" rowspan="25" style="vertical-align:top;" headers="d38175e66 ">Data Model Objects (DMOs)</td>

            <td data-label="Associated Bundle" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d38175e69 ">Shared bundle across channels</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Affiliation</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Campaign</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Individual</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Market Journey</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Market Journey Activity </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Marketing Journey</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 "> Party Identification</td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e69 ">Selectable outside of channel bundles</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Market Journey Activity Run</td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d38175e69 "> MCE Email Bundle</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Contact Point Email </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Einstein Email Engagement Scores</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Email Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Email Publication </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Email Template</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 "> Engagement Topic </td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d38175e69 ">MCE Mobile Connect</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Communication Subscription Consent</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Contact Point Phone</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Message Engagement </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">SMS Template</td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d38175e69 ">MCE Mobile Push</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Contact Point App</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Device</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Device Application Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Device Application Template</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Einstein Push Engagement Scores</td>

          </tr>
          <tr class="">
            <td data-label="Associated Bundle" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d38175e69 ">MCE WhatsApp</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Contact Point OTT Service </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e72 ">Message Template</td>

          </tr>
        </tbody>
      </table>

If you have more than one data space, grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.