---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdb73c05f86dec114847ea51bd360674640c46bbe7bfb44778ae463bf860bd7f
title: Automotive Cloud for Dealer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_dealers_sku.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_dealers_sku.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93fe133b6d586a30e521eb6fb05b08cad9d06574047729adad3368a3d9b8013b
description: Build relationships with your dealer by empowering them to optimize operations through comprehensive tools provided by Automotive Cloud for Dealer. Enhance customer relationships, improve service delivery, and accelerate growth by building dealer-specific solutions.
products:
  - Automotive
release: "264"
---
# Automotive Cloud for Dealer

Build relationships with your dealer by empowering them to optimize operations through comprehensive tools provided by Automotive Cloud for Dealer. Enhance customer relationships, improve service delivery, and accelerate growth by building dealer-specific solutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Automotive Cloud for Dealer is subject to certain usage restrictions as described in the [AppExchange Program Policies](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/alliance-agreements-and-terms/salesforce-partner-program-policies.pdf). This feature is strictly restricted for use by ISV partners who are part of the Salesforce Partner Program. To learn more, review the [ISVForce guide](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/packaging_intro.htm) carefully. Usage data from [Government Cloud and Government Cloud Plus](https://www.salesforce.com/solutions/industries/government1/products/government-cloud/) orgs isn’t available in Automotive Cloud for Dealer.

Provide dealers the flexibility to build directly on the platform and operate with industry-standard systems. Simplify implementation and reduce costs for dealerships to cater to local dealer needs. Use the out-of-the-box applications to accelerate the development and deployment of new features and solutions.

## Supported Licenses

These licenses and their corresponding product features are available to you when you set up Automotive Cloud for Dealer.

 
| License Name | Description |
| --- | --- |
| AutomotiveDealerEssentialsAddOn | Enables dealer essentials, branch management, and appraisal management functionalities |
| AutomotiveSchedulerAddOn | Enables Automotive scheduler functionalities |
| LightningSchedulerAddOn | Enables salesforce scheduler functionalities in a Salesforce org |
| SchedulerAppointmentRecordLimit | Enables entitlements at org level for Salesforce scheduler |
| ManufacturingPartnerLeadMgmtAddOn | Enables Automotive lead and opportunity management in a Salesforce org |
| FleetManagementAddOn | Enables fleet data model in a Salesforce org |
| OmniScriptMonthlyFixedEntitlementEE | Enables Omnistudio entitlements in a Salesforce org |
| OmniStudioDesignerAddon | Enables users to use Omnistudio designer in a Salesforce org |
| OmniStudioRuntimeAddon | Enables users to run Omniscripts in a Salesforce org |

## Features and Permissions

Enable these features to enable Automotive Cloud for Dealer as an admin. You must have the System Administrator profile.

- Setup> Feature Settings> Automotive> Dealer Essentials for Automotive
- Setup> Feature Settings> Appraisal Management Settings> Appraisal Management
- Setup> Feature Settings> Fleet Management Settings> Fleet Management
- Setup> Feature Settings> Automotive> Dealer Essentials for Automotive> Automotive Scheduler
- Setup> Feature Settings> Salesforce Scheduler> Salesforce Scheduler Settings> Multi-Resource Scheduling
- Setup> Feature Settings> Salesforce Scheduler> Salesforce Scheduler Settings> Operating Hours for Service Territory Members for Work Type Groups
- Setup> Feature Settings> Group Membership Settings> Group Membership
- Setup> Feature Settings> Automotive> Partner Lead Management
- Setup> Feature Settings> Omnistudio Settings> Standard Omnistudio Runtime

Assign these required permission set licenses and permission sets to your user record.

  
| Permission Set License Required | Description | User Permission Required |
| --- | --- | --- |
| Automotive Dealer Essentials | Gives users access to a selected set of Automotive objects and features that can be used by dealerships to manage vehicles and customers. | Assign the Manage Appraisals and Valuations, Use Automotive Cloud Features For Dealerships, and User license to access Branch Management in Financial Services Cloud user permissions. |
| Automotive Scheduler for Experience Cloud | Gives users access to Salesforce Scheduler features in Experience Cloud to schedule appointments. | Assign the Use Scheduler in Experience Cloud for Automotive user permission to schedule and manage appointments using the Automotive template in Experience Cloud. |
| Partner Lead Management for Experience Cloud | Gives users access to lead management features in Experience Cloud. | Assign the Use Partner Lead Management Features in Experience Cloud user permission to manage leads and opportunities in Experience Cloud. |
| Fleet Management for Experience Cloud | Gives users access to Fleet Management features. | Assign the Use Fleet Management Features in Experience Cloud user permission to track and manage fleets of assets or vehicles in Experience Cloud. |

## Supported Objects

Here's the list of objects available in Automotive Cloud for Dealer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note We have listed only the objects included in the foundational data model for Automotive Cloud. For standard objects related to Platform, Sales Cloud, or Service Cloud features, please refer to the relevant documentation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100357e327">Addon</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100357e330">Objects</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Addon" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e327 ">Automotive Dealer Essentials</td>

            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e330 "><a name="auto_dealers_sku__ul_a3h_j5w_r2c"><!-- --></a>
              <ul id="auto_dealers_sku__ul_a3h_j5w_r2c">
                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_accountaccountrelation.htm?q=account%20account%20relationship" target="_blank">Account Account Relationship</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_accountcontactrelation.htm?q=Account%20Contact%20Relation" target="_blank">Account Contact Relation</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_address.htm" target="_blank">Address</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asset.htm" target="_blank">Asset</a>
                </li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetaccountparticipant.htm" target="_blank">Asset Account Participant</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetcontactparticipant.htm" target="_blank">Asset Contact Participant</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetmilestone.htm" target="_blank">Asset Milestone</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_assetrelationship.htm" target="_blank">Asset Relationship</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetwarranty.htm" target="_blank">Asset Warranty</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_branchunit.htm" target="_blank">Branch Unit</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_businessbrand.htm" target="_blank">Business Brand</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_businessprofile.htm" target="_blank">Business Profile</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_contactcontactrelation.htm" target="_blank">Contact Contact Relation</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_geocountry.htm" target="_blank">GeoCountry</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_geostate.htm" target="_blank">GeoState</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_location.htm" target="_blank">Location</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_partyrelationshipgroup.htm" target="_blank">Party Relationship Group</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_partyrolerelation.htm" target="_blank">Party Role Relation</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_productwarrantyterm.htm" target="_blank">Product Warranty Term</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_product2.htm" target="_blank">Product2</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_vehicle.htm?q=Vehicle" target="_blank">Vehicle</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_vehicledefinition.htm" target="_blank">Vehicle Definition</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_warrantyterm.htm" target="_blank">Warranty Term</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.mfg_api_devguide.meta/mfg_api_devguide/sforce_api_objects_productrelatedmaterial.htm" target="_blank">Product Related Material</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productrelatedcomponent.htm" target="_blank">Product Related Component</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_unitofmeasure.htm" target="_blank">UnitOfMeasure</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Addon" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e327 ">Automotive Scheduler for Experience Cloud</td>

            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e330 "><a name="auto_dealers_sku__ul_qg3_s5w_r2c"><!-- --></a>
              <ul id="auto_dealers_sku__ul_qg3_s5w_r2c">
                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.workdotcom_dev_guide.meta/workdotcom_dev_guide/wkfsl_sforce_api_objects_serviceresource.htm" target="_blank">Service Resource</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_serviceresourceskill.htm?q=Service%20Resource" target="_blank">Service Resource Skill</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_serviceterritorymember.htm" target="_blank">Service Territory Member</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_serviceappointment.htm" target="_blank">Service Appointment</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_worktype.htm" target="_blank">Work Type</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_worktypegroupmember.htm" target="_blank">Work Type Group Member</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_worktypegroup.htm" target="_blank">Work Type Group</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_serviceterritory.htm" target="_blank">Service Territory</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_scheduler_developer_guide.meta/salesforce_scheduler_developer_guide/sforce_api_objects_serviceterritoryworktype.htm" target="_blank">Service Territory Work Type</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_operating_hours_dmo.htm" target="_blank">Operating Hours</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_timeslot.htm" target="_blank">Time Slot</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_scheduler_developer_guide.meta/salesforce_scheduler_developer_guide/sforce_api_objects_operatinghoursholiday.htm" target="_blank">Operating Hours Holiday</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Addon" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e327 ">Partner Lead Management for Experience Cloud</td>

            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e330 "><a name="auto_dealers_sku__ul_pjp_45w_r2c"><!-- --></a>
              <ul id="auto_dealers_sku__ul_pjp_45w_r2c">
                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_leadpreferredseller.htm" target="_blank">Lead Preferred Seller</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_leadlineitem.htm" target="_blank">Lead Line Item</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_datastreamsautomotive_cloud_mappings_for_opportuity_preferred_seller.htm&amp;type=5&amp;language=en_US" target="_blank">Opportunity Preferred Seller</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Addon" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e327 ">Fleet Management for Experience Cloud</td>

            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e330 "><a name="auto_dealers_sku__ul_hfd_rvw_r2c"><!-- --></a>
              <ul id="auto_dealers_sku__ul_hfd_rvw_r2c">
                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_fleet.htm" target="_blank">Fleet</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_fleetasset.htm" target="_blank">FleetAsset</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_fleetparticipant.htm" target="_blank">Fleet Participant</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Supported Features

Here's the list of automotive features in Automotive Cloud for Dealer.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100357e633">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100357e636">References</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e633 ">Foundation Data Model</td>

            <td data-label="References" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e636 ">Refer to the relevant object relationship diagrams in <a href="https://help.salesforce.com/s/articleView?id=ind.auto_data_model.htm&amp;type=5&amp;language=en_US" target="_blank">Automotive Cloud Data Model</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e633 ">Groups, Households, and Other Stakeholders</td>

            <td data-label="References" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e636 "><a name="auto_dealers_sku__ul_nqw_jyc_p2c"><!-- --></a>
              <ul id="auto_dealers_sku__ul_nqw_jyc_p2c">
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_groups_households.htm&amp;type=5&amp;language=en_US" target="_blank">Groups and Households in Automotive
                    Cloud</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_create_businness_profiles.htm&amp;type=5&amp;language=en_US" target="_blank">Business Profiles in Automotive
                    Cloud</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_create_asset_account_participants.htm&amp;type=5&amp;language=en_US" target="_blank">Asset Account Participants in Automotive
                    Cloud</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_create_asset_contact_participants.htm&amp;type=5&amp;language=en_US" target="_blank">Asset Contact Participants in Automotive
                    Cloud</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e633 ">OmniStudio</td>

            <td data-label="References" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e636 "><a href="https://help.salesforce.com/s/articleView?id=ind.auto_omnistudio_package.htm&amp;type=5&amp;language=en_US" target="_blank">OmniStudio for Automotive Cloud</a></td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e633 ">Lead Disposition</td>

            <td data-label="References" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e636 "><a href="https://help.salesforce.com/s/articleView?id=ind.auto_manage_leads_and_opportunities.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Leads and Opportunities in Automotive
                Cloud</a></td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e633 ">Trade-In Valuations</td>

            <td data-label="References" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e636 "><a name="auto_dealers_sku__ul_mqs_3xy_p2c"><!-- --></a>
              <ul id="auto_dealers_sku__ul_mqs_3xy_p2c">
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_tam_manage_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Appraisals for Vehicles</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_tam_setup_parent_topic.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Appraisal Management</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e633 ">Branch Management</td>

            <td data-label="References" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e636 "><a name="auto_dealers_sku__ul_anp_pbd_p2c"><!-- --></a>
              <ul id="auto_dealers_sku__ul_anp_pbd_p2c">
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_configure_branch_mngmnt_dealer.htm&amp;type=5&amp;language=en_US" target="_blank">Configure Branch Management for Automotive
                    Cloud</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_user_branch_management.htm&amp;type=5&amp;language=en_US" target="_blank">Track Branch Performance in Automotive
                    Cloud</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e633 ">Vehicle Console</td>

            <td data-label="References" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e636 "><a name="auto_dealers_sku__ul_sqc_sbd_p2c"><!-- --></a>
              <ul id="auto_dealers_sku__ul_sqc_sbd_p2c">
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_vehicle_console_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Explore the Vehicle Console in Automotive
                    Cloud</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_vehicle_page_layout.htm&amp;type=5&amp;language=en_US" target="_blank">Vehicle Console and Components</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e633 ">Vehicle Service and Test Drive Appointment Scheduling</td>

            <td data-label="References" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e636 "><a name="auto_dealers_sku__ul_vxp_qxy_p2c"><!-- --></a>
              <ul id="auto_dealers_sku__ul_vxp_qxy_p2c">
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_scheduler_parent_test_drive.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Test Drive Appointments in Automotive
                    Cloud</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_scheduler_parent_vehicle_service.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Vehicle Service Appointments in
                    Automotive Cloud</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_configure_scheduler_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Appointment Scheduling in Automotive
                    Cloud</a>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e633 ">Product Catalog Management</td>

            <td data-label="References" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e636 "><a name="auto_dealers_sku__ul_tzw_thf_2fc"><!-- --></a>
              <ul id="auto_dealers_sku__ul_tzw_thf_2fc">
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.auto_product_pcm_bundle.htm&amp;type=5&amp;language=en_US" target="_blank">Product Bundles and Design Attributes in
                    Automotive Cloud</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Apart from the automotive features, Automotive Cloud for Dealer also includes Platform, Sales, and Service features.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100357e838">Product Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100357e841">Feature</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Name" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d100357e838 ">Platform</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e841 ">Guided Onboarding</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e841 ">Home + Spotlight</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e841 ">Accounts and Contacts</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e841 ">Prebuilt Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="Product Name" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d100357e838 ">Sales</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e841 ">Leads and Opportunities</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e841 ">Email Integration &amp; Einstein Activity Capture Standard</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e841 ">Quotes and Forecasting</td>

          </tr>
          <tr class="">
            <td data-label="Product Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d100357e838 ">Service</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e841 ">Case Management</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d100357e841 ">Knowledge Management</td>

          </tr>
        </tbody>
      </table>