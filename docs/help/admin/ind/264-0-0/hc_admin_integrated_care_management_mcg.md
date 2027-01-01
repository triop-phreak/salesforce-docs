---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d35b2788379994d7dd084918fea1dbcd496b84a1da00709514d41ab3d6a96403
title: MCG Integration with Integrated Care Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_mcg.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18fb5ee33511338f14439f52ca4ebaa3a2628bcda1f91ae00709fd5111fd22af
description: The integration with Milliman Care Guidelines (MCG) enables care managers to access assessments based on clinical guidelines from MCG and create care plans for patients. MCG’s industry standard guidelines help users make informed decisions on patient care, resulting in improved outcomes such as reduced length of stay and higher independent quality ratings.
products:
  - Health
release: "264"
---
# MCG Integration with Integrated Care Management

The integration with Milliman Care Guidelines (MCG) enables care managers to access assessments based on clinical guidelines from MCG and create care plans for patients. MCG’s industry standard guidelines help users make informed decisions on patient care, resulting in improved outcomes such as reduced length of stay and higher independent quality ratings.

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
    </table>

In Integrated Care Management, users can access MCG assessments from the Assessment component. When you enable MCG Care Guidelines, the Assessment component displays a slightly different interface from the standard component for Discovery Framework-based internal assessments. You can access internal assessments, external assessments, and suggested assessments from the component. You also get more options to quickly search and filter the assessments you’re looking for.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note You need an agreement with MCG and MCG API credentials to access MCG assessments and guidelines in Health Cloud.

Some MCG assessments have clinical annotations, citations, and references linked next to the questions. Care managers can easily check the clinical source or reference for a question while administering the assessment. Having crucial information handy helps care managers save time and ensure credibility of the assessment.

The **QM** tag in some MCG assessment questions indicates that the question is important for quality metric reporting and shouldn’t be skipped.

Similar to internal, Discovery Framework-based assessments, users can create care plans from completed MCG assessments using the OmniScript care plan creation workflow. MCG recommends problems, goals, and interventions based on the responses to the assessment. These care plan elements have the MCG icon next to them to indicate that they’re MCG recommendations. Users can add more problems, goals, and interventions from the care plan interface, but they aren’t tagged with the MCG icon.

There are different intervention types that come from MCG, such as SEND intervention that users can download as a PDF and send to patients.

## The Data Model

Integrated Care Management uses new and existing objects in Health Cloud to model data that comes from the MCG system.

After you administer an MCG assessment, the assessment’s metadata is stored in the External Assessment Definition object in Health Cloud. The external assessment itself is stored in the Assessment object, similar to internal assessments. The assessment question is represented using the Assessment Question object and the selected response is stored in the Assessment Question Response object.

When you create care plans from MCG assessments, use the FHIR R4-aligned Care Task and Care Task Details objects to represent subinterventions. Problems recommended by MCG are mapped to Health Condition, while barriers are mapped to Care Barrier.

Here’s a list of the objects used to model MCG data in Health Cloud and the level of access your users need.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172792e106">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172792e109">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172792e112">Required Access</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e106 ">External Assessment Definition</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e109 ">Represents the metadata of the MCG assessment</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e112 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e106 ">Assessment</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e109 ">Represents the MCG assessment</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e112 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e106 ">Assessment Question</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e109 ">Represents a question in the MCG assessment</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e112 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e106 ">Assessment Question Response</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e109 ">The selected response of a question</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e112 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e106 ">Suggested Assessment Definition</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e109 ">An optional, secondary assessment suggested from the responses to a primary MCG
              assessment</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e112 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e106 ">Suggested Assessment Reason</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e109 ">Represents the reasons an assessment was suggested</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e112 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e106 ">Care Task</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e109 ">A healthcare-related task, specifically sub-tasks for MCG-based care
              plans</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e112 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e106 ">Care Task Detail</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e109 ">Represents extra details on a healthcare-related task </td>

            <td data-label="Required Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e112 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e106 ">Health Condition</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e109 ">Represents a care plan’s problem recommended by MCG</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e112 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e106 ">Care Barrier</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e109 ">Represents a care plan’s social determinant of health recommended by MCG </td>

            <td data-label="Required Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d172792e112 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

- **[Compare MCG Assessments with Internal Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg_vs_internal_assessments.htm&release=264.0.0&type=5)**  
    MCG assessments evaluate patients and create care plans following industry standard guidelines published by MCG. Internal assessments - Discovery Framework-based assessments configured in Salesforce - recommend care plan components using a response recommendations decision table. While both assessment types create care plans based on patient responses, they vary in functionality.
- **[Set Up Your Org for MCG Assessments and Care Guidelines](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg_setup.htm&release=264.0.0&type=5)**  
    To access MCG assessments and care guidelines in Integrated Care Management, enable MCG Care Guidelines, configure remote site settings, create a named credential, and create a permission set. Finally, connect Health Cloud with the MCG system by creating an integration definition.
- **[Add MCG-Related Components to Record Pages](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_add_mcg_components_to_record_pages.htm&release=264.0.0&type=5)**  
    To enable care managers to administer MCG assessments and create care plans from completed assessments, place the Assessment component and care plan interface on record pages. To track the history of an MCG assessment, place the Assessment history component on the assessment record page.
- **[Set Up Prefills for MCG Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_prefills_mcg_assessments_setup.htm&release=264.0.0&type=5)**  
    Set up prefills for MCG assessments by turning on Prefill MCG Assessment Questions in Setup. Then, configure the disclosure for prefilled assessments and specify the look-back period. With assessment prefills enabled, Integrated Care Management automatically prefills a patient's newly launched MCG assessment based on the the most recent and relevant responses from previously submitted responses for the same assessment.
- **[Enable Autosave for MCG Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_enable_autosave_mcg_assessments.htm&release=264.0.0&type=5)**  
    Enable autosave for MCG assessments so that care managers can administer assessments without worrying about data loss. As care managers enter assessment responses, the assessment is automatically saved every few seconds.
- **[Configure MCG Assessments for Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg_assessments_experience_sites_setup.htm&release=264.0.0&type=5)**  
    To enable community users to complete MCG assessments on Experience Cloud sites,add the External User Assessments component to your site, configure the external assessment integration definition for MCG assessments, and assign the required permissions.

#### See Also

- [_Salesforce Help:_ Integrated Care Management Data Model and Permissions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_data_model.htm&type=5&language=en_US)
- [_Salesforce Help:_Discovery Framework Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/discovery_framework_standard_objects.htm)