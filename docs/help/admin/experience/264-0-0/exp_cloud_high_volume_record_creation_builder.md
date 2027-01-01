---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9c446e4170dc889c000b46d6c97db373e437d1af59ccc668a943996e54b9890
title: Use Experience Builder to Configure Micro-Batching for High-Volume Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_high_volume_record_creation_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_record_creation_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 438d3c4ed6818ae599ae2a360e9e0913724b8d6d043ad30b1386636ceadcc6b9
description: Use the Create Record Form, Contact Support Form, or Lead Form (LWC) components to create cases, leads, and custom objects more efficiently. When records are collected into batches and processed asynchronously, your site can process more records at a time. Batch processing improves performance and keeps your site moving during traffic spikes.
products:
  - Experiences
release: "264"
---
# Use Experience Builder to Configure Micro-Batching for High-Volume Sites

Use the Create Record Form, Contact Support Form, or Lead Form (LWC) components to create cases, leads, and custom objects more efficiently. When records are collected into batches and processed asynchronously, your site can process more records at a time. Batch processing improves performance and keeps your site moving during traffic spikes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99438e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99438e70 ">To configure record and case creation in batches:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99438e70 ">Use Micro-Batching to Create Records</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99438e70 ">To publish an Experience Cloud site: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99438e70 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To enable users to configure micro-batching, select the **Use Micro-Batching to Create Records** permission on the user’s profile.

The following applies to authenticated users who create records in batches using micro-batching:

- They can click **Upload File** on a component to attach files to cases submitted in batches.
- They own all records that they create via micro-batching.
- Field-level security and record type access are bypassed when creating the records. They apply after the record is created.
- Records created via micro-batching use the default record type for the org when created via micro-batching.
- When creating a child record, only Read access on the parent record is required.

1. To configure record creation for micro-batching, click the **Create Record Form** component.
2. In the Site Performance section of the component settings, select **Create records in batches**.
    
    The Create Record Form can be used to create any object. Cases, leads, and custom objects can be created in batches. Other records are still created one at a time.
    
    The Contact Support Form component can be used to create cases in batches.
3. To configure the Contact Support Form for micro-batching, click the **Contact Support Form** component.
4. In the Site Performance section of the component settings, select **Create cases in batches**.
5. To apply your changes, publish your site.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note The Leads Form (LWC) also uses micro-batching to create leads in batches rather than one at a time. The Lead Form LWC component is enabled for micro-batching by default and requires no further configuration. For more information, see the [Lightning Web Component Developer Guide](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.reference).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

![Create Record Form component with Create records in batches option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/exp_cloud_high_volume_record_creation_builder.png)

#### See Also

- [Use Apex to Configure Record Creation in Batches for High-Volume Sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_record_creation_apex.htm&release=264.0.0&type=5 "Experience Cloud site users can create more cases, leads, and custom objects per second when they’re collected into batches and processed asynchronously rather than one at a time. Batch processing improves performance and keeps your site moving during heavy traffic spikes. You can invoke batch record creation using the Apex method added for this purpose.")
- [High-Volume Self-Registration and Record Creation](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_microbatching.htm&release=264.0.0&type=5 "High-volume sites often involve heavier than usual registration traffic and record creation. You can process more self-registrations and record creations per second when you process them in small batches, called micro-batches, instead of one at a time. After they’re submitted, the requests are collected into batches, and the batches are processed asynchronously. Processing transactions using micro-batching improves performance and keeps your site moving during heavy traffic spikes.")
- [Create Record Form](https://help.salesforce.com/s/articleView?id=experience.rss_create_record_form.htm&release=264.0.0&type=5 "The Create Record Form component displays the action layout when a user clicks an action from the Create Record button.")
- [Contact Support Form](https://help.salesforce.com/s/articleView?id=experience.rss_contact_support_form.htm&release=264.0.0&type=5 "The Contact Support Form allows guest and authenticated users to create cases from a site. It works with the Case Deflection component to help site members find articles and discussions to answer questions as text is being entered into the form.")