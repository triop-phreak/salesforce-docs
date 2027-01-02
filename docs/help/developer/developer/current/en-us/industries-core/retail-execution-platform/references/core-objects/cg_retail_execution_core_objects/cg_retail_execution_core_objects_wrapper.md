---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b5fe1d443b0c1c4f54611ac8fa9ad8746bfa97d245f0ed8bf3eb6d749f6742d
title: Retail Execution Platform Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/cg_retail_execution_core_objects_wrapper.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/cg_retail_execution_core_objects_wrapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f26b4ae117851bbcc49d828ae457e7b8f59afb3f0c2998425b0680c83212437e
products:
  - Consumer Goods
---
# Retail Execution Platform Objects

Contains the objects for retail execution.



-   **[Account](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_account.md)**  
 Represents an individual account, which is an organization or person involved with your business (such as customers, competitors, and partners).
-   **[AccountAccountRelation](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountaccountrelation.md)**  
 Represents a relationship between accounts, such as a relationship between a dealer account and a household account.
-   **[AccountFlattenedHierarchy](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountflattenedhierarchy.md)**  
 Each row represents a flattened map of a complex account hierarchy, linking a child account directly to all its parent levels. This record enables faster data roll-ups for reporting and customer segmentation.
-   **[AccountInternalOrgUnit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountinternalorgunit.md)**  
 Each row represents the relationship between an account and a specific Internal Organization Unit, including shared attributes that apply within that unit. This object organizes account and business processes data based on markets and avoids data duplication by linking a single account record to different operational units.
-   **[AccountProductCategoryClsfn](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountproductcategoryclsfn.md)**  
 Each row records the specialized classification that is assigned to an Account for a single Product Category. This record provides information related to the store’s specific capacity and relevance for that category.
-   **[AccountRole](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountrole.md)**  
 Each row represents a specific role that an account plays in a business process, such as Bill-to Party,Orderer, or Payer. These account roles help streamline order processing, delivery, billing, and invoicing in Consumer Goods Cloud.
-   **[AccountTeamMemberPeriod](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountteammemberperiod.md)**  
 Each row of this object represents the assignment of a specific user to an account for a defined period. It specifies the user's role within the territory and supports substitution to ensure continuous account coverage.
-   **[AccountVisitSchedulePlan](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountvisitscheduleplan.md)**  
 Each row represents the scheduling configuration for an account and visit type, including frequency, cadence, and preferred days.
-   **[ActionableList](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_actionablelist.md)**  
 Represents an actionable list.
-   **[ActionableListMember](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_actionablelistmember.md)**  
 Represents an individual actionable list item.
-   **[AsmtTaskDefTemplateIndDef](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_asmttaskdeftemplateinddef.md)**  
 Each row links an assessment task definition template with an assessment indicator definition, ensuring needed quality or safety checks are included for relevant task definitions.
-   **[AsmtTskDefAcct](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_asmttskdefacct.md)**  
 Each row represents the relationship between an account and an assessment task definition. This defines whether the task applies to the specific customer. Additionally, ensures that only relevant assessment tasks are assigned to specific customers.
-   **[AsmtTskDefActionableList](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_asmttskdefactionablelist.md)**  
 Assessment Task Definition Actionable List links an Assessment Task Definition to specific Actionable Lists. This mapping enables users to efficiently plan and deploy standardized assessment tasks across multiple store locations simultaneously.
-   **[AsmtTskDefProdt](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_asmttskdefprodt.md)**  
 Each row shows the relationship between a product and an assessment task definition. It ensures relevant task definitions are assigned and only meaningful data is collected for each product.
-   **[AsmtTskDefTmpl](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_asmttskdeftmpl.md)**  
 Each row is a template for creating assessments or surveys. It includes the status, business unit, and user and customer policies. This template makes task definition and survey creation easier. It provides a standard framework and ensures compliance.
-   **[AssessmentIndDefinedValue](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmentinddefinedvalue.md)**  
 Stores the list of acceptable values which are defined as part of assessment indicator definition for a single and multi select question.
-   **[AssessmentIndicatorDefinition](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmentindicatordefinition.md)**  
 Define parameters or metrics that act as markers of compliance for partner visit tasks.
-   **[AssessmentIndValue](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmentindvalue.md)**  
 Stores the list of target or captured values which are defined as part of assessment indicator definition for a single and multi select question.
-   **[AssessmentTask](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmenttask.md)**  
 Perform activities such as planogram check, inventory check, promotion check, in-store survey, or custom task in stores to capture information.
-   **[AssessmentTaskContentDocument](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmenttaskcontentdocument.md)**  
 Associate content documents to visits, tasks, promotions, or planograms.
-   **[AssessmentTaskDefinition](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmenttaskdefinition.md)**  
 Associate an assessment task with an assessment indicator definition.
-   **[AssessmentTaskIndDefinition](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmenttaskinddefinition.md)**  
 Associate an assessment indicator definition with an assessment task definition.
-   **[AssessmentTaskOrder](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmenttaskorder.md)**  
 Define an order activity that the sales rep can perform during a visit to the stores.
-   **[Asset](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_asset.md)**  
 Standard and custom fields extend the standard Asset object in Consumer Goods Cloud to represent an item of commercial value, such as a product sold by your company or a competitor, that a customer has purchased.
-   **[Assortment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assortment.md)**  
 Represents a list of products that are eligible for sale in a store.
-   **[AssortmentListingModule](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assortmentlistingmodule.md)**  
 Each row represents a junction between an Assortment and a Retail Listing Module to define which listing modules are relevant for a specific assortment. This junction controls the columns rendered in the product grid by filtering out irrelevant modules and displaying only the subset of modules associated with the assortment.
-   **[AssortmentProdtListMdl](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assortmentprodtlistmdl.md)**  
 Each row specifies the listing module applicable for an assortment product. This record determines the facing and pricing attribute required to ensure a correct product assignment.

-   **[AssortmentProduct](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assortmentproduct.md)**  
 Associate products to an assortment.
-   **[AssortmentSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assortmentspec.md)**  
 Each row represents a template for product assortments. Manufacturers use these templates to set rules for product availability and manage product distribution based on order type, legal requirements, or regional aspects.
-   **[Contact](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_contact.md)**  
 Represents a contact, which is a person associated with an account.
-   **[ContentDocument](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_contentdocument.md)**  
 Represents a document that has been uploaded to a library in Salesforce CRM Content or Salesforce Files.
-   **[ContentDocumentLink](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_contentdocumentlink.md)**  
 Represents the link between a Salesforce CRM Content document, Salesforce file, or ContentNote and where it's shared. A file can be shared with other users, groups, records, and Salesforce CRM Content libraries.
-   **[ContentVersion](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_contentversion.md)**  
 Represents a specific version of a document in Salesforce CRM content or Salesforce Files.
-   **[DigitalSignature](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_digitalsignature.md)**  
 Represents a signature captured on a service report in field service.
-   **[Event](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_event.md)**  
 Represents an event in the calendar. In the user interface, event and task records are collectively referred to as activities.
-   **[InStoreLocation](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_instorelocation.md)**  
 Create locations within a retail store’s layout such as aisles, shelves, or backrooms.
-   **[InternalOrganizationUnit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_internalorganizationunit.md)**  
 Represents an organization that an Employee belongs to. In API version 49.0 and later, this object supports reports, criteria-based sharing rules, and history tracking, plus you can exclude individual fields from custom page layouts.
-   **[InternalOrgUnitUser](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_internalorgunituser.md)**  
 Each row represents a relationship between an internal organization unit and a user to define their business unit, default templates, and work schedule.
-   **[Location](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_location.md)**  
 Represents details about a facility, building, room, or region.
-   **[LocationAssortment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_locationassortment.md)**  
 Each row links a specific assortment such as a mix of products or SKUs to a warehouse location. It enables a store manager to accurately track and manage the assortments available in a warehouse for storage and distribution.
-   **[LocationUserAssignment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_locationuserassignment.md)**  
 Each row associates an individual to a warehouse. An individual can be a driver, supervisor, or a sales representative. This object manages user access and roles within a warehouse.




-   **[MerchandisingSection](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_merchandisingsection.md)**  
 Each row represents a physical zone or area within a store where products are placed, such as a cooler section, checkout aisle, snacks gondola, beverage end-cap, or frozen foods door. Merchandise Sections enable activities, surveys, and product placements to be scoped to specific store locations rather than the entire store, supporting fixture-level compliance tracking and spatial guidance for store visits.
-   **[MobileDeepLink](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_mobiledeeplink.md)**  
 Each row has a link that takes the user directly to a specific part of an app or mobile website, supporting efficient field sales activities.
-   **[ObjectTerritory2Association](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_objectterritory2association.md)**  
 Represents an association (by assignment) between a territory and an object record such as an account or a lead.
-   **[ObjectTerritory2AssociationPeriod](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_objectterritory2associationperiod.md)**  
 Each row of this object links a specific customer account, such as a store, with a defined territory for a given period.
-   **[OperatingHours](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_operatinghours.md)**  
 Represents the hours in which a service territory, service resource, or account is available for work. OperatingHours is used by Field Service, Salesforce Scheduler, Salesforce Meetings, Sales Engagement, and Workforce Engagement.
-   **[Order](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_order.md)**  
 Represents an order associated with a contract or an account.
-   **[OrderItem](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_orderitem.md)**  
 Represents an order product that your organization sells.
-   **[OrderItemSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_orderitemspec.md)**  
 Each row represents the configuration for an order product type (for example, Standard, Return, or Free). It defines the specific pricing logic and inventory deduction or addition rules for accurate order fulfillment.
-   **[OrderSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_orderspec.md)**  
 Each row represents the complete specification for an order type such as Standard or Return Order. It defines the allowed product assortments, promotion eligibility, and inventory tracking rules during order fulfillment.
-   **[OrderSpecAssortment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_orderspecassortment.md)**  
 Each row represents the relationship between a sales document assortment and an order template. This association enables the consistent and efficient ordering of specific product sets (for example, advertising materials) for recurring campaigns.
-   **[OrderSpecOrderItemSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_orderspecorderitemspec.md)**  
 Each row represents the relationship between an Order Specification and its Order Product Specification. This link connects the configured order type to product rules, that governs product-level behaviors such as pricing and inventory impact.


-   **[PartyRoleRelation](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_partyrolerelation.md)**  
 Represents information about the type of relationship between the participants in a group or household.
-   **[Presentation](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_presentation.md)**  
 Represents a collection of presentations, each with various attributes such as activation dates, the ability to be sent by email, associated tags, and gestures.
-   **[PresentationLinkedPage](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_presentationlinkedpage.md)**  
 Represents the connection between a presentation and its associated presentation pages.
-   **[PresentationPage](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_presentationpage.md)**  
 Represents a collection of pages that can be used within a presentation. Each page can contain multiple slides. Pages can be reused across different presentations.
-   **[PresentationPartyAccess](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_presentationpartyaccess.md)**  
 Represents the access-sharing details of a presentation with a healthcare professional, including an expiration date for that access.
-   **[Product2](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_product2.md)**  
 Represents a product that your company sells.
-   **[ProductCatalog](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productcatalog.md)**  
 The container that holds a Product Category hierarchy.
-   **[ProductCatalogQual](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productcatalogqual.md)**  
 Each row of this object connects product catalogs to internal organization units to define which catalog applies in each market for order taking. This association ensures that sales teams access the correct catalog based on market requirements for order taking, accurate product selection, and consistent reporting.
-   **[ProductCategory](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productcategory.md)**  
 Represents the category that products are organized in.
-   **[ProductCategoryProduct](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productcategoryproduct.md)**  
 Holds the relation between product and product category to assign products to a category.
-   **[ProductInternalOrgUnit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productinternalorgunit.md)**  
 Each row represents the relationship between a product and an internal organization unit, defining market-specific strategies based on regional consumer behavior and buying patterns.
-   **[ProductItem](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productitem.md)**  
 Represents the stock of a product at a particular inventory location, such as a warehouse or a distribution lot. Product item records represent your inventory. A product item is associated with an inventory location and stores the quantity of products at that location.


-   **[ProductItemTransaction](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productitemtransaction.md)**  
 Represents an action taken on a product item. Product item transactions track when a product is consumed, replenished, adjusted, or transferred. Product item transactions are auto-generated records that specify the quantity of products impacted by the action.

-   **[ProductUnitOfMeasure](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productunitofmeasure.md)**  
 Each row represents a product's unit of measure (for example, case or pallet) and its relationship to the base unit, letting users define specific rules and conversion factors for ordering, sales, and logistics.
-   **[Promotion](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_promotion.md)**  
 Represents a promotion associated with the loyalty program. It captures the information such as type of the promotion, issue of a voucher or credit points, promotion enrollment, and status of the promotion.
-   **[PromotionChannel](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_promotionchannel.md)**  
 Associate a promotion with a store, store group, or an account.
-   **[PromotionPresentation](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_promotionpresentation.md)**  
 Each row links a promotion with sales content. The content, which is related to a promotion, enables Sales representatives to deliver a consistent and effective pitch to Store Managers.
-   **[PromotionTactic](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_promotiontactic.md)**  
 Each row represents a promotion tactic which is an executable action that is assoicated with a promotion to achieve business results such as customer loyalty and sales boost.
-   **[PromotionTacticProduct](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_promotiontacticproduct.md)**  
 Each row associates a product with a promotion tactic. This record uses Product and Promotion Tactic objects to specify a tactic that is associated with a product.
-   **[PromotionTacticSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_promotiontacticspec.md)**  
 Each row represents the specification of a promotion tactic used to drive promotion tactic-related business processes.
-   **[RetailListingModule](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_retaillistingmodule.md)**  
 Each row represents a module that a Consumer Goods (CG) manufacturer uses for better store classification.
-   **[RetailStore](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_retailstore.md)**  
 Create records for physical retail stores associated to business accounts.
-   **[RetailVisitKpi](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_retailvisitkpi.md)**  
 Capture the actual information during a visit against the defined assessment indicator definition and target values.
-   **[Route](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_route.md)**  
 Each row details a route, including default start time, vehicle, user, and tour locations. Routes are blueprints for planning tours. They help companies manage tour logistics, streamline tour operations, and optimize deliveries or sales tours.
-   **[RoutePoint](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_routepoint.md)**  
 Each row represents the relationship between a route and an account, specifying the visit sequence and the validity dates for the scheduled visits in a tour. This object helps to efficiently plan and manage visits for accounts during a tour.
-   **[StoreAssortment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_storeassortment.md)**  
 Associate an assortment to either a store, a store group, or an account.
-   **[Task](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_task.md)**  
 Represents a business activity such as making a phone call or other to-do items. In the user interface, Task and Event records are collectively referred to as activities.
-   **[Territory2](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_territory2.md)**  
 Represents a sales territory. Available if Sales Territories has been enabled.
-   **[TimeSheet](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_timesheet.md)**  
 Represents a schedule of a service resource’s time in Field Service or Workforce Engagement.
-   **[TimeSheetEntry](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_timesheetentry.md)**  
 Represents a span of time that a service resource spends on a field service task.
-   **[TimeSheetEntrySpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_timesheetentryspec.md)**  
 Each row defines a timesheet activity, including its maximum allowed duration to enforce corporate time limits and prevent over-reporting for tasks such as sales or training.
-   **[TimeSheetSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_timesheetspec.md)**  
 Each row represents the validation and workflow rules for a timesheet, such as maximum activity hours and whether users can backdate entries. This object helps to automate the approval routing to regional leads and maintain compliance with regional labor laws.
-   **[TimeSlot](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_timeslot.md)**  
 Represents a period of time on a specified day of the week during which work can be performed in Field Service, Salesforce Scheduler, or Workforce Engagement. Operating hours consist of one or more time slots.
-   **[Tour](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_tour.md)**  
 Each row details an operational trip, including driver, start and end times, visit and vehicle details. This object tracks executable tours, driver accountability, vehicle condition, and operational efficiency by comparing planned versus actual data.



-   **[TradeDgtSgnSpecSet](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_tradedgtsgnspecset.md)**  
 The Trade Digital Signature Specification Set is an object designed to group multiple digital signature specifications together. This grouping is necessary because a single business process such as processing an order or making a delivery might require multiple distinct signatures. For example, requiring one signature from a delivery driver and another from a store receiver to establish proof of delivery.
-   **[TradeDgtSignatureSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_tradedgtsignaturespec.md)**  
 Each row defines the specific signing authority within a digital signature specification. It specifies the required role, authentication needs, signing order, and whether the signature is mandatory.
-   **[TradeInternalOrgUnit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_tradeinternalorgunit.md)**  
 Each row represents a trade-specific configuration for an internal organization unit, capturing accrual settings, account team member offsets, visit calendar setup, and tax jurisdiction used in retail execution and trade promotion management.
-   **[TradePromotion](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_tradepromotion.md)**  
 Each row represents a planned promotional activity between a manufacturer and a customer intended to increase product sales volume and profitability over a defined time frame.
-   **[TradePromotionSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_tradepromotionspec.md)**  
 Each row represents the specification for a trade promotion, including configuration and business rules used to create and manage trade promotions.
-   **[TradePromSpecTacticSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_tradepromspectacticspec.md)**  
 Each row represents a junction between a (Trade) Promotion Specification and Promotion Tactic Specification to specify which promotion tactic specification can be used for a given promotion specification.
-   **[UnitOfMeasure](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_unitofmeasure.md)**  
 Defines the units and systems of units used to express and account for quantities.
-   **[User](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_user.md)**  
 Represents a user in your organization.
-   **[UserTerritory2Association](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_userterritory2association.md)**  
 Represents an association (by assignment) between a territory and a user record.
-   **[UserTerritory2AssociationPeriod](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_userterritory2associationperiod.md)**  
 Each row of this object defines a user's assignment to a specific territory for a defined period. It specifies the user's role within the territory, indicates whether they are the primary manager. Uses start and end dates to track the assignment history.
-   **[Visit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_visit.md)**  
 Represents information about a visit that a manager schedules for a field rep to perform, usually at distributor, supplier, and partner locations.
-   **[VisitSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_visitspec.md)**  
 Each row represents a standardized visit template, defining the user's workflow with operational rules, GPS validation, and display settings for visit execution. This object helps to standardize and control field operations.
