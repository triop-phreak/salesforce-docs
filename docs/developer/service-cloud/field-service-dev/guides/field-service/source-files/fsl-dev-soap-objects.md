---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4d059cffb55b21a18a4dcb43d4eb6418aaedbdd83a801f5e309a3f95ae0a53b
title: Field Service Standard and Custom Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-soap-objects.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-soap-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22e4e4712b2ab45768579645cb35354eea093d0945f001050122a78351aedf99
products:
  - Field Service
---

# Field Service Standard and Custom Objects

A list of standard Salesforce objects and Salesforce-managed custom objects used in Field Service.

The following list links to reference information for the standard objects and Salesforce-managed custom objects. Some objects are specific to Field Service, while others are used across a variety Salesforce features.

**note:** Most objects are available only if Field Service is enabled. Objects not tied to Field Service enablement are shown with an asterisk (\*).

-   [Address](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_address.htm)

    Represents a mailing, billing, or home address.

-   [ApptBundleAggrDurDnscale](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apptbundleaggrdurdnscale.htm)

    Sums the duration of the bundle members, reduced by a predefined percentage.

-   [ApptBundleAggrPolicy](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apptbundleaggrpolicy.htm)

    Policy that defines how the property values of the bundle members are aggregated and assigned to the bundle.

-   [ApptBundleConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apptbundleconfig.htm)

    Represents the general parameters that define the behavior of the bundle.

-   [ApptBundlePolicy](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apptbundlepolicy.htm)

    Policy that defines how the bundling of service appointments should be handled.

-   [ApptBundlePolicySvcTerr](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apptbundlepolicysvcterr.htm)

    Represents a link between the BundlePolicy and the ServiceTerritory.

-   [ApptBundlePropagatePolicy](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apptbundlepropagatepolicy.htm)

    Policy that defines which property values are inherited from the bundle to the bundle members or are assigned as constant values in the bundle members.

-   [ApptBundleRestrictPolicy](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apptbundlerestrictpolicy.htm)

    Policy that defines the restrictions that are considered while forming a bundle.

-   [ApptBundleSortPolicy](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apptbundlesortpolicy.htm)

    Policy that defines the properties by which the bundle members are sorted within the bundle. Can also be used in the automatic mode for determining the order of the automatic selection of bundle members.

-   [AppExtension](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appextension.htm)

    Represents a connection between the Field Service mobile app and another app, typically for passing record data to the Salesforce mobile app or other apps.

-   [Asset^(\*)](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asset.htm)

    Represents an item of commercial value, such as a product sold by your company or a competitor, that a customer has purchased.

-   [AssetAccountParticipant](https://developer.salesforce.com/docs/service/automotive-cloud/objects/sforce-api-objects-assetaccountparticipant.md)

    Represents a junction between the Asset and Account objects describing the association between a participating account and an asset.

-   [AssetAttribute](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetattribute.htm)

    Stores asset attributes to track and analyze asset conditions to improve their uptime.

-   [AssetContactParticipant](https://developer.salesforce.com/docs/service/automotive-cloud/objects/sforce-api-objects-assetcontactparticipant.md)

    Represents a junction between the Asset and Contact objects describing the association between a participating contact and an asset.

-   [AssetDowntimePeriod^(\*)](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetdowntimeperiod.htm)

    Represents a period during which an asset is not able to perform as expected. Downtime periods include planned activities, such as maintenance, and unplanned events, such as mechanical breakdown.

-   [AssetRelationship^(\*)](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetrelationship.htm)

    Represents a non-hierarchical relationship between assets due to an asset modification; for example, a replacement, upgrade, or other circumstance. In Revenue Lifecycle Management, this object represents an asset or assets grouped in a bundle or set.

-   [AssetWarranty](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetwarranty.htm)

    Defines the warranty terms applicable to an asset along with any exclusions and extensions.

-   [AssignedResource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assignedresource.htm)

    Represents a service resource who is assigned to a service appointment in Field Service and Lightning Scheduler. Assigned resources appear in the Assigned Resources related list on service appointments.

-   [AssociatedLocation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_associatedlocation.htm)

    Represents a link between an account and a location in Field Service. You can associate multiple accounts with one location. For example, a shopping center location may have multiple customer accounts.

-   [AttributeDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_attributedefinition.htm)

    Represents a product, asset, or object attribute, for example, a hardward specification or software detail.

-   [AttributePicklist](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_attributepicklist.htm)

    Represents a custom picklist for an asset attribute.

-   [AttributePicklistValue](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_attributepicklistvalue.htm)

    Represents the values of an asset attribute picklist.

-   [ContractLineItem^(\*)](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contractlineitem.htm)

    Represents a product covered by a service contract (customer support agreement).

-   [ContractLineOutcome](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contractlineoutcome.htm)

    Represents information on a contract line outcome’s captured data and other related parameters that are used when capturing data.

-   [ContractLineOutcomeData](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contractlineoutcomedata.htm)

    Represents the contract line outcome’s captured data. It stores the data that was captured between the contract line outcome’s start date and end date.

-   [DigitalSignature](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_digitalsignature.htm)

    Represents a signature captured on a service report in field service.

-   [Entitlement^(\*)](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitlement.htm)

    Represents the customer support an account or contact is eligible to receive.

-   [EntityMilestone^(\*)](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitymilestone.htm)

    Represents a required step in a customer support process on a work order. The Salesforce user interface uses the term “object milestone.

-   [Expense](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_expense.htm)

    Represents an expense linked to a work order. Service resource technicians can log expenses, such as tools or travel costs.

-   [ExpenseReport](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_expensereport.htm)

    Represents a report that summarizes expenses.

-   [ExpenseReportEntry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_expensereportentry.htm)

    Represents an entry in an expense report.

-   [FieldServiceMobileSettings](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fieldservicemobilesettings.htm)

    Represents a configuration of settings that control the Field Service iOS and Android mobile app experience.

-   [FldSvcObjChg](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fldsvcobjchg.htm)

    Represents a change made to one of a service appointment’s tracked fields.

-   [FldSvcObjChgDtl](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fldsvcobjchgdtl.htm)

    Represents the details of a change made to one of a service appointment’s tracked fields.

-   [FSL__Time_Dependency__c](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fsl__time_dependency__c.htm)

    Represents a dependency between two service appointments. This object is used to define scheduling relationships between two appointments. It allows you to determine the order and timing in which dependent appointments should be scheduled.

-   [GeolocationBasedAction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_geolocationbasedaction.htm)

    Represents a geolocation-based action, which is an action that’s triggered when a user enters, exits, or is within the area of the associated object.

-   [LinkedArticle](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_linkedarticle.htm)

    Represents a knowledge article that is attached to a work order, work order line item, or work type.

-   [Location](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_location.htm)

    Represents a warehouse, service vehicle, work site, or other element of the region where your team performs field service work. In API version 49.0 and later, you can associate activities with specific locations. Activities, such as the tasks and events related to a location, appear in the activities timeline when you view the location detail page. Also in API version 49.0 and later, Work.com users can view Employees as a related list on Location records. In API version 51.0 and later, this object is available for Omnichannel Inventory and represents physical locations where inventory is available for fulfilling orders.

-   [MaintenanceAsset](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_maintenanceasset.htm)

    Represents an asset covered by a maintenance plan in field service. Assets can be associated with multiple maintenance plans.

-   [MaintenancePlan](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_maintenanceplan.htm)

    Represents a preventive maintenance schedule for one or more assets in field service.

-   [MaintenanceWorkRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_maintenanceworkrule.htm)

    Represents the recurrence pattern for a maintenance record.

-   [MobileSettingsAssignment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_mobilesettingsassignment.htm)

    Represents the assignment of a particular field service mobile settings configuration to a user profile.

-   [OperatingHours](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_operatinghours.htm)

    Represents the hours in which a service territory, service resource, or account is available for work. OperatingHours is used by Field Service, Salesforce Scheduler, Salesforce Meetings, Sales Engagement, and Workforce Engagement.

-   [OperatingHoursHoliday](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_operatinghoursholiday.htm)

    Represents the day or hours for which a service territory and service resources exclusive to the service territory are unavailable in Field Service, Salesforce Scheduler, Salesforce Meetings, Sales Engagement, or Workforce Engagement.

-   [Pricebook2^(\*)](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebook2.htm)

    Represents a price book that contains the list of products that your org sells.

-   [Product2^(\*)](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_product2.htm)

    Represents a product that your company sells.

-   [ProductConsumed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productconsumed.htm)

    Represents an item from your inventory that was used to complete a work order or work order line item in field service.

-   [ProductConsumedState](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productconsumedstate.htm)

    Represents the status of an item from your inventory that was used to complete a work order or work order line item in Field Service.

-   [ProductItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productitem.htm)

    Represents the stock of a particular product at a particular location in field service, such as all bolts stored in your main warehouse.

-   [ProductItemTransaction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productitemtransaction.htm)

    Represents an action taken on a product item in field service. Product item transactions are auto-generated records that help you track when a product item is replenished, consumed, or adjusted.

-   [ProductRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productrequest.htm)

    Represents an order for a part or parts in field service.

-   [ProductRequestLineItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productrequestlineitem.htm)

    Represents a request for a part in field service. Product request line items are components of product requests.

-   [ProductRequired](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productrequired.htm)

    Represents a product that is needed to complete a work order or work order line item in field service.

-   [ProductServiceCampaign](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productservicecampaign.htm)

    Represents a set of activities to be performed on a product service campaign asset, such as a product recall for safety issues or product defects.

-   [ProductServiceCampaignItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productservicecampaignitem.htm)

    Represents a product service campaign's asset.

-   [ProductServiceCampaignItemStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productservicecampaignitemstatus.htm)

    Represents a status for a product service campaign item in field service.

-   [ProductServiceCampaignStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productservicecampaignstatus.htm)

    Represents a status for a product service campaign in field service.

-   [ProductTransfer](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_producttransfer.htm)

    Represents the transfer of inventory between locations in field service.

-   [ProductWarrantyTerm](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productwarrantyterm.htm)

    Defines the relationship between a product or product family and warranty term.

-   [RecordsetFilterCriteria](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_recordsetfiltercriteria.htm)

    Represents a set of filters that can be used to match service appointments or assets based on your criteria fields.

-   [RecordsetFilterCriteriaRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_recordsetfiltercriteriarule.htm)

    Represents a rule using fields from the designated source object to create filters on the filtered, or target, object.

-   [RecordsetFltrCritMonitor](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_recordsetfltrcritmonitor.htm)

    Monitors whether the value of an asset attribute is within the threshold of a recordset filter criteria (RFC).

-   [ResourceAbsence](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_resourceabsence.htm)

    Represents a time period in which a service resource is unavailable to work in Field Service, Salesforce Scheduler, or Workforce Engagement.

-   [ResourcePreference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_resourcepreference.htm)

    Represents an account’s preference for a specified service resource on field service work.

-   [ReturnOrder](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorder.htm)

    Represents the return or repair of inventory or products in Field Service, or the return of order products in Order Management.

-   [ReturnOrderLineItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorderlineitem.htm)

    Represents a specific product that is returned or repaired as part of a return order in Field service, or a specific order item that is returned as part of a return order in Order Management.

-   [SerializedProduct](https://developer.salesforce.com/docs/service/healthcare-api/hc-sforce-api-objects-serializedproduct.md)

    Records serial numbers for each individual product in an inventory.

-   [SerializedProductTransaction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serializedproducttransaction.htm)

    Represents transactions performed on a serialized product.

-   [ServiceAppointment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceappointment.htm)

    Represents an appointment to complete work for a customer in Field Service, Lightning Scheduler,Intelligent Appointment Management, and Virtual Care.

-   [ServiceAppointmentStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceappointmentstatus.htm)

    Represents a possible status of a service appointment in field service.

-   [ServiceContract^(\*)](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_servicecontract.htm)

    Represents a customer support contract (business agreement).

-   [ServiceCrew](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_servicecrew.htm)

    Represents a group of service resources who can be assigned to service appointments as a unit.

-   [ServiceCrewMember](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_servicecrewmember.htm)

    Represents a technician service resource that belongs to a service crew.

-   [ServiceReport](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_servicereport.htm)

    Represents a report that summarizes a work order, work order line item, or service appointment.

-   [ServiceReportLayout](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_servicereportlayout.htm)

    Represents a service report template in field service.

-   [ServiceResource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceresource.htm)

    Represents a service technician or service crew in Field Service and Salesforce Scheduler, or a rep in Workforce Engagement.

-   [ServiceResourceCapacity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceresourcecapacity.htm)

    Represents the maximum number of scheduled hours or number of service appointments that a capacity-based service resource can complete within a specific time period.

-   [ServiceResourceSkill](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceresourceskill.htm)

    Represents a skill that a service resource possesses in Field Service and Lightning Scheduler.

-   [ServiceTerritory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceterritory.htm)

    Represents a geographic or functional region in which work can be performed in Field Service, Salesforce Scheduler, or Workforce Engagement.

-   [ServiceTerritoryLocation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceterritorylocation.htm)

    Represents a location associated with a particular service territory in field service.

-   [ServiceTerritoryMember](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceterritorymember.htm)

    Represents a service resource who can be assigned in a service territory in Field Service, Salesforce Scheduler, or Workforce Engagement.

-   [Shift](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shift.htm)

    Represents a shift for service resource scheduling.

-   [ShiftPattern](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shiftpattern.htm)

    Represents a pattern of templates for creating shifts.

-   [ShiftPatternEntry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shiftpatternentry.htm)

    ShiftPatternEntry links a shift template to a shift pattern.

-   [ShiftTemplate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shifttemplate.htm)

    Represents a template for creating shifts.

-   [Shipment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shipment.htm)

    Represents the transport of inventory in field service or a shipment of order items in Order Management.

-   [Skill^(\*)](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_skill.htm)

    Represents a category or group of Chat users or service resources in Field Service or Workforce Engagement.

-   [SkillRequirement](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_skillrequirement.htm)

    Represents a skill that is required to complete a particular task in Field Service, Omni-Channel, Salesforce Scheduler, or Workforce Engagement. Skill requirements can be added to pending service routing objects in Omni-Channel. They can be added to work types, work orders, and work order line items in Field Service and Lightning Scheduler. And they can be added to job profiles in Workforce Engagement.

-   [TimeSheet](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_timesheet.htm)

    Represents a schedule of a service resource’s time in Field Service or Workforce Engagement.

-   [TimeSheetEntry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_timesheetentry.htm)

    Represents a span of time that a service resource spends on a field service task.

-   [TimeSlot](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_timeslot.htm)

    Represents a period of time on a specified day of the week during which work can be performed in Field Service, Salesforce Scheduler, or Workforce Engagement. Operating hours consist of one or more time slots.

-   [TravelMode](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_travelmode.htm)

    Represents a travel mode used for travel time calculations. The records include information about the type of transportation (such as Car or Walking), whether a vehicle can take toll roads, and whether a vehicle is transporting hazardous materials.

-   [WarrantyTerm](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_warrantyterm.htm)

    Represents warranty terms defining the labor, parts, and expenses covered, along with any exchange options, provided to rectify issues with products.

-   [WorkCapacityAvailability](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workcapacityavailability.htm)

    Represents the available work capacity for a specific time and service territory.

-   [WorkCapacityLimit](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workcapacitylimit.htm)

    Represents the capacity limit in a specific service territory for a workstream or for the whole service territory in a given period.

-   [WorkCapacityUsage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workcapacityusage.htm)

    Represents the capacity usage in a specific service territory for a workstream or for the whole service territory in a given period.

-   [WorkOrder^(\*)](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorder.htm)

    Represents field service work to be performed for a customer.

-   [WorkOrderLineItem^(\*)](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorderlineitem.htm)

    Represents a subtask on a work order in field service.

-   [WorkOrderLineItemStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorderlineitemstatus.htm)

    Represents a possible status of a work order line item in field service.

-   [WorkPlan](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workplan.htm)

    Represents a work plan for a work order or work order line item.

-   [WorkPlanSelectionRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workplanselectionrule.htm)

    Represents a rule that selects a work plan for a work order or work order line item.

-   [WorkPlanTemplate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workplantemplate.htm)

    Represents a template for a work plan.

-   [WorkPlanTemplateEntry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workplantemplateentry.htm)

    Represents an object that associates a work step template with a work plan template.

-   [WorkOrderStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorderstatus.htm)

    Represents a possible status of a work order in field service.

-   [WorkStep](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workstep.htm)

    Represents a work step in a work plan.

-   [WorkStepStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workstepstatus.htm)

    Represents a picklist for a status category on a work step.

-   [WorkStepTemplate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_worksteptemplate.htm)

    Represents a template for a work step.

-   [WorkType](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_worktype.htm)

    Represents a type of work to be performed in Field Service and Lightning Scheduler. Work types are templates that can be applied to work order or work order line items.

-   [WorkTypeGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_worktypegroup.htm)

    Represents a grouping of work types used to categorize types of appointments available in Lightning Scheduler, or to define scheduling limits in Field Service.

-   [WorkTypeGroupMember](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_worktypegroupmember.htm)

    Represents the relationship between a work type and the work type group it belongs to.


